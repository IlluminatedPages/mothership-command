/* ================= VIEWS, SETTINGS, HANGAR ================= */
const cv=$('cv'),hcv=$('hcv');
function show(v){for(const id of['home','tutorial','about','game'])$(id).hidden=id!==v;setGameMode(v==='game');if(v!=='game')scrollTo(0,0);if(v==='about')aboutArt();if(v==='home'){hangar();renderRecord()}}
document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>{audio();sfx('click');show(b.dataset.go)}));
let PM='1v1';const MDESC={'1v1':'Your world against one rival. Aurum, the rich planet, sits between you with two contested mines, and each world has a mine of its own near home.','ffa':'Free-for-all: every world fights for itself, and the last mothership standing wins. The map grows with the number of worlds.','custom':'Set up your own war: choose how many worlds fight, which race each one is, and who is allied with whom. Teammates start side by side.'};
const TEAMN=['Team A','Team B','Team C','Team D'];
function customUI(){const me=SET.race;CUSTOM.slots[0].race=me;const used=new Set();CUSTOM.slots=CUSTOM.slots.filter((c,i)=>{if(i>0&&c.race===me)return false;if(used.has(c.race))return false;used.add(c.race);return true});if(CUSTOM.slots.length<2){const r=WP.map(p=>p.name).find(n=>!used.has(n));CUSTOM.slots.push({race:r,team:1})}
  const rows=CUSTOM.slots.map((c,i)=>{const opts=WP.map(p=>p.name).filter(n=>n===c.race||!CUSTOM.slots.some(o=>o.race===n));const col=WP.find(p=>p.name===c.race).col;
    return`<div class="crow" style="--c:${col}"><span class="who"><i></i>${i?'AI '+i:'You'}</span>${i?`<select data-cr="${i}" aria-label="Race of world ${i+1}">${opts.map(n=>`<option ${n===c.race?'selected':''}>${n}</option>`).join('')}</select>`:`<b class="me">${c.race}</b>`}<select data-ct="${i}" aria-label="Team of world ${i+1}"><option value="s" ${c.team==null?'selected':''}>Solo</option>${TEAMN.map((t,k)=>`<option value="${k}" ${c.team===k?'selected':''}>${t}</option>`).join('')}</select>${i>1?`<button type="button" class="crm" data-cx="${i}" aria-label="Remove world ${i+1}">✕</button>`:'<span class="crm"></span>'}</div>`}).join('');
  const sides=new Set(CUSTOM.slots.map((c,i)=>c.team==null?'s'+i:'t'+c.team));
  $('customBox').innerHTML=rows+`<div class="cfoot"><button type="button" id="cadd" ${CUSTOM.slots.length>=8?'disabled':''}>+ Add a world</button><span class="cwarn">${sides.size<2?'Put at least one world on another side.':''}</span></div>`;
  $('launchbtn').disabled=PM==='custom'&&sides.size<2;saveCustom()}
$('customBox').addEventListener('change',e=>{const r=e.target.closest('[data-cr]'),t=e.target.closest('[data-ct]');if(r)CUSTOM.slots[+r.dataset.cr].race=r.value;if(t)CUSTOM.slots[+t.dataset.ct].team=t.value==='s'?null:+t.value;customUI()});
$('customBox').addEventListener('click',e=>{const x=e.target.closest('[data-cx]');if(x){CUSTOM.slots.splice(+x.dataset.cx,1);customUI();return}if(e.target.closest('#cadd')&&CUSTOM.slots.length<8){const r=WP.map(p=>p.name).find(n=>!CUSTOM.slots.some(o=>o.race===n)&&n!==SET.race);if(r)CUSTOM.slots.push({race:r,team:null});customUI()}});
function pickMode(m){PM=m;setTimeout(battleSum,0);for(const b of document.querySelectorAll('[data-pm]')){const on=b.dataset.pm===m;b.classList.toggle('on',on);b.setAttribute('aria-checked',on)}$('mdesc').textContent=MDESC[m];$('ffaRow').hidden=m!=='ffa';$('customBox').hidden=m!=='custom';$('launchbtn').disabled=false;if(m==='custom')customUI()}
$('modeseg').addEventListener('click',e=>{const b=e.target.closest('[data-pm]');if(b)pickMode(b.dataset.pm)});pickMode('1v1');
$('launchbtn').onclick=()=>{audio();startMatch(PM)};
$('playbtn').onclick=()=>{audio();$('launch').scrollIntoView({behavior:RM?'auto':'smooth',block:'start'})};
$('quickbtn').onclick=()=>{audio();if(PM==='custom'&&$('launchbtn').disabled)pickMode('1v1');startMatch(PM)};
function battleSum(){const md={'1v1':'1v1','ffa':`All Worlds at War · ${ffaN} worlds`,'custom':'Custom battle'}[PM]||PM;const t=`${SET.race} · ${md} · ${SET.diff} · events ${SET.events}${SET.fog?' · fog of war':''}`;$('lsum').textContent=t;$('qsum').textContent='Quick battle: '+t}
$('nm').onclick=()=>{ffaN=Math.max(3,ffaN-1);$('nv').textContent=ffaN;battleSum()};$('np').onclick=()=>{ffaN=Math.min(8,ffaN+1);$('nv').textContent=ffaN;battleSum()};
function segFill(id,opts,key,fmt){const el=$(id);el.innerHTML=opts.map(o=>`<button type="button" data-v="${o}" class="${SET[key]==o?'on':''}">${fmt?fmt(o):o}</button>`).join('');
  el.onclick=e=>{const b=e.target.closest('[data-v]');if(!b)return;let v=b.dataset.v;v=v==='true'?true:v==='false'?false:isNaN(+v)?v:+v;SET[key]=v;saveSet();sfx('click');refreshSet()}}
function refreshSet(){setTimeout(()=>{try{battleSum()}catch(e){}},0);segFill('diffseg',Object.keys(DIFF),'diff');segFill('diffseg2',Object.keys(DIFF),'diff');segFill('spdseg',[.75,1,1.25,1.5],'speed',v=>v+'×');segFill('qualseg',Object.keys(QUAL),'qual');segFill('viewseg',['3D','2D'],'view');
  segFill('clmseg',[15,25,40,60],'claim',v=>v+' s');segFill('edgeseg',[true,false],'edge',v=>v?'On':'Off');segFill('fogseg',[false,true],'fog',v=>v?'On':'Off');segFill('cbseg',[false,true],'cb',v=>v?'On':'Off');segFill('calmseg',[false,true],'calm',v=>v?'On':'Off');segFill('batseg',[false,true],'bat',v=>v?'On':'Off');segFill('evseg',['Off','Calm','Chaos'],'events',v=>v);$('vm').value=SET.music;$('vs').value=SET.sfx}
$('vm').oninput=e=>{SET.music=+e.target.value;applyVol();saveSet()};$('vs').oninput=e=>{SET.sfx=+e.target.value;applyVol();saveSet()};
let wasPaused=false;
document.querySelectorAll('.openset').forEach(b=>b.addEventListener('click',()=>{audio();refreshSet();if(G&&!G.over&&!G.demo){wasPaused=G.paused;G.paused=true}$('set').hidden=false;$('setclose').focus()}));
$('setclose').onclick=()=>{$('set').hidden=true;if(G&&!G.over&&!G.demo)G.paused=wasPaused};
refreshSet();
function shipShot(k,type,style,col,skin,x,y,size,ang,glowOn=true){if(style===0)style='Terra';else if(style===1)style='Acidus';const sp=shipSprite(type,style,col,skin),s=size/sp.w*1.25;const x2=k.getContext('2d');
  if(glowOn){x2.globalCompositeOperation='lighter';const e=engOf(style,col,skin);x2.save();x2.translate(x-Math.cos(ang)*size*.5,y-Math.sin(ang)*size*.5);x2.rotate(ang);x2.scale(2,1);x2.globalAlpha=.8;const r=size*.18;x2.drawImage(glow(e),-r,-r,r*2,r*2);x2.restore();x2.globalCompositeOperation='source-over';x2.globalAlpha=1}
  x2.save();x2.translate(x,y);x2.rotate(ang);x2.drawImage(sp.img,-sp.w*s/2,-sp.w*s/2,sp.w*s,sp.w*s);x2.restore()}
function sceneBG(k,sector){const x=k.getContext('2d'),W=k.width,H=k.height;x.drawImage(nebula(sector),0,0,W,H);const t=starTiles()[1];x.globalAlpha=.8;x.drawImage(t,0,0,W,H*W/512>H?H:H);x.globalAlpha=1;
  const s=SECTORS[sector];x.globalCompositeOperation='lighter';x.drawImage(glow(s.sun.join(',')),W*s.sx-W*.25,H*s.sy-W*.25,W*.5,W*.5);x.globalCompositeOperation='source-over';
  const g=x.createRadialGradient(W/2,H/2,H*.3,W/2,H/2,W*.7);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.6)');x.fillStyle=g;x.fillRect(0,0,W,H)}
function msShot(k,race,col,skin,x,y,size,rot){const sp=msSprites(race,col,skin),x2=k.getContext('2d'),s=size/sp.w;x2.globalCompositeOperation='lighter';const g=glow(rgb(col)),r=size*.75;x2.globalAlpha=.35;x2.drawImage(g,x-r,y-r,r*2,r*2);x2.globalAlpha=1;x2.globalCompositeOperation='source-over';
  x2.save();x2.translate(x,y);x2.rotate(rot);x2.drawImage(sp.ring,-sp.w*s/2,-sp.w*s/2,sp.w*s,sp.w*s);x2.rotate(-rot*1.3);x2.drawImage(sp.core,-sp.w*s/2,-sp.w*s/2,sp.w*s,sp.w*s);x2.restore()}
let raceDone='';
function races(){const key=SET.race+SET.sector+SET.qual+SET.skin;if(raceDone===key)return;raceDone=key;
  $('races').innerHTML=WP.map(p=>`<button type="button" class="pick race ${SET.race===p.name?'on':''}" data-race="${p.name}" style="--c:${p.col}" aria-pressed="${SET.race===p.name}" title="${RACES[p.name].t}"><canvas width="400" height="250"></canvas><span><i class="dot"></i>${p.name}</span><small>${RACES[p.name].d}</small></button>`).join('');
  {const uq=U[RUNIQ[SET.race]],sw=SW[SET.race];$('racenote').innerHTML=`<div><h4>${esc(RACES[SET.race].t)}</h4><p><b>Trait.</b> ${esc(RTRAIT[SET.race])}</p></div><div><h4>Unique · Tier 3</h4><p><b>${esc(uq.n)}.</b> ${esc(uq.d)}</p></div><div><h4>Superweapon · Tier 4</h4><p><b>${esc(sw.n)}.</b> ${esc(sw.d)}</p></div>`}battleSum();
  setTimeout(()=>{for(const b of $('races').children){const k=b.querySelector('canvas'),r=b.dataset.race,p=WP.find(o=>o.name===r),sk=r==='Terra'?SET.skin:'Aegis';sceneBG(k,SET.sector);msShot(k,r,p.col,sk,120,125,170,.4);
    shipShot(k,'flag',r,p.col,sk,290,95,110,-.4);shipShot(k,'cruiser',r,p.col,sk,250,190,70,-.4);shipShot(k,'bomber',r,p.col,sk,345,170,48,-.4);shipShot(k,'fighter',r,p.col,sk,355,60,30,-.4);shipShot(k,'fighter',r,p.col,sk,375,85,30,-.4)}},20)}
$('races').onclick=e=>{const b=e.target.closest('[data-race]');if(!b)return;SET.race=b.dataset.race;saveSet();raceDone='';races();modeText();if(PM==='custom')customUI()};
function modeText(){const me=WP.find(p=>p.name===SET.race);for(const el of document.querySelectorAll('[data-me]'))el.innerHTML=`<span class="chip" style="--c:${me.col}"><i></i>${me.name}</span>`}
let hangDone='';
function hangar(){races();modeText();const key=SET.skin+SET.sector+SET.qual;if(hangDone===key)return;hangDone=key;
  $('skins').innerHTML=Object.keys(SKINS).map(k=>`<button type="button" class="pick ${SET.skin===k?'on':''}" data-skin="${k}"><canvas width="400" height="250"></canvas><span>${k}</span><small>${SKINS[k].d}</small></button>`).join('');
  $('sectors').innerHTML=Object.keys(SECTORS).map(k=>`<button type="button" class="pick ${SET.sector===k?'on':''}" data-sec="${k}"><canvas width="400" height="250"></canvas><span>${k}</span><small>${SECTORS[k].d}</small></button>`).join('');
  setTimeout(()=>{for(const b of $('skins').children){const k=b.querySelector('canvas'),sk=b.dataset.skin;sceneBG(k,SET.sector);shipShot(k,'flag',0,'#8fd3ff',sk,215,130,150,-.35);shipShot(k,'cruiser',0,'#8fd3ff',sk,95,195,85,-.35);shipShot(k,'cruiser',0,'#8fd3ff',sk,320,55,80,-.35);shipShot(k,'fighter',0,'#8fd3ff',sk,330,205,34,-.35);shipShot(k,'fighter',0,'#8fd3ff',sk,362,180,34,-.35)}
    for(const b of $('sectors').children){const k=b.querySelector('canvas');sceneBG(k,b.dataset.sec)}},20)}
$('skins').onclick=e=>{const b=e.target.closest('[data-skin]');if(!b)return;SET.skin=b.dataset.skin;saveSet();hangDone='';raceDone='';hangar()};
$('sectors').onclick=e=>{const b=e.target.closest('[data-sec]');if(!b)return;SET.sector=b.dataset.sec;saveSet();hangDone='';raceDone='';hangar()};
let aboutOnce=false;
function aboutArt(){if(aboutOnce)return;aboutOnce=true;
  $('ucards').innerHTML=UORD.map(k=>`<div class="ucard"><canvas width="480" height="270" data-u="${k}"></canvas><div><b>${U[k].names[0]}</b> / ${U[k].names[1]}<br><small>${U[k].role} · Tier ${U[k].t}</small></div></div>`).join('');
  setTimeout(()=>{for(const k of $('ucards').querySelectorAll('canvas')){const t=k.dataset.u,sz=t==='fighter'?120:t==='flag'?230:180;sceneBG(k,SET.sector);const me=WP.find(p=>p.name===SET.race),op=SET.race==='Acidus'?WP[0]:WP.find(p=>p.name==='Acidus');shipShot(k,t,me.name,me.col,SET.skin,150,135,sz,-.3);shipShot(k,t,op.name,op.col,'Aegis',345,135,sz,PI-.3)}},20)}
$('utable').innerHTML='<thead><tr><th>Unit (terran / alien)</th><th>Role</th><th class="n">Tier</th><th class="n">Cost</th><th class="n">Build</th><th class="n">Supply</th><th class="n">Hull</th><th class="n">Range</th><th>Strong against</th><th>Weak against</th></tr></thead><tbody>'+
  UORD.map(k=>{const u=U[k];return`<tr><td><b>${u.names[0]}</b> / ${u.names[1]}<br><small style="color:var(--mut)">${u.d}</small></td><td>${u.role}</td><td class="n">${u.t}</td><td class="n">${u.cost}</td><td class="n">${u.time}s</td><td class="n">${u.sup}</td><td class="n">${u.hp}</td><td class="n">${u.range}</td><td>${u.good}</td><td>${u.bad}</td></tr>`}).join('')+'</tbody>';
if($('lore'))$('lore').innerHTML=WP.map(w=>`<div class="lcard" style="--c:${w.col}"><h3><i></i>${w.name}</h3><div class="t">${RACES[w.name].t}</div><p>${LORE[w.name].l}</p><p class="why"><b>Why they fight:</b> ${LORE[w.name].w}</p></div>`).join('');
$('atable').innerHTML='<thead><tr><th>Key</th><th>Ability</th><th>Effect</th><th class="n">Cooldown</th></tr></thead><tbody>'+AK.map(k=>`<tr><td><kbd>${AB[k].k}</kbd></td><td>${AB[k].n}</td><td>${AB[k].d}</td><td class="n">${AB[k].cd?AB[k].cd+' s':'—'}</td></tr>`).join('')+'</tbody>';
const FDOTS={testudo:[[-45,-30],[-15,-30],[15,-30],[45,-30],[-45,-6],[-15,-6],[15,-6],[45,-6],[-45,18],[-15,18],[15,18],[45,18],[-45,42],[-15,42],[15,42],[45,42]].map(([x,y])=>[x,y-8]),line:[[-60,0],[-30,0],[0,0],[30,0],[60,0],[-90,12],[90,12]],spear:[[0,-28],[-26,-4],[26,-4],[-52,20],[52,20],[0,34]],pincer:[[0,10],[-28,-10],[28,-10],[-56,-30],[56,-30],[0,34]],square:[[-30,-30],[0,-30],[30,-30],[30,0],[30,30],[0,30],[-30,30],[-30,0],[0,0]]};
$('fgrid').innerHTML=FK.map(k=>`<div class="fcard"><svg viewBox="-110 -50 220 100" aria-hidden="true"><path d="M0 -46 l-6 10 h12z" fill="#ff5a4f"/>${FDOTS[k].map(([x,y])=>`<rect x="${x-9}" y="${y-3}" width="18" height="6" rx="2" fill="#8fd3ff" stroke="#05080e"/>`).join('')}</svg><h3>${FORMS[k].n} <kbd>${FORMS[k].k}</kbd></h3><p>${FORMS[k].d}</p></div>`).join('');
$('wtable').innerHTML='<thead><tr><th>World</th><th>Race</th><th>Trait</th><th>Unique Tier 3 unit</th></tr></thead><tbody>'+WP.map(w=>{const uq=U[RUNIQ[w.name]];return`<tr><td><span class="chip" style="--c:${w.col}"><i></i>${w.name}</span></td><td><b>${RACES[w.name].t}</b><br><small style="color:var(--mut)">${RACES[w.name].d}</small></td><td><small>${RTRAIT[w.name]}</small></td><td><b>${uq.n}</b> · ${uq.cost} alloy<br><small style="color:var(--mut)">${uq.d}</small></td></tr>`}).join('')+'</tbody>';

/* ================= HUD ================= */
const flagTaken=w=>G.ships.some(s=>s.w===w.i&&s.type==='flag')||w.queue.some(q=>q.type==='flag');
function canBuild(w,k){const u=U[k];if(!w.alive||!unlocked(w,k))return'locked';if(k==='flag'&&flagTaken(w))return'one';if(w.queue.length>=10)return'queue';if(supUsed(w)+u.sup>supCap(w))return'supply';if(w.alloy<costOf(w,k))return'alloy';return''}
function build(k){const w=G&&G.worlds[0];if(!w||G.over)return;const why=canBuild(w,k);
  if(why){sfx('deny');if(why==='queue')note('The build queue is full (10).');else if(why==='supply')note('Not enough supply. Claim mines or upgrade your tier.');else if(why==='locked')note(`Upgrade to Tier ${U[k].t} to unlock ${uName(w,k)}.`);else if(why==='one')note(`Only one ${uName(w,k)} per world. You can build another if it is destroyed.`);return}
  const pc=costOf(w,k);w.alloy-=pc;w.queue.push({type:k,sq:w.deploy,t:0,c:pc});ui(true)}
function tierUp(){const w=G.worlds[0],nt=w.tier+1;if(!TIERS[nt]||w.res||w.alloy<TIERS[nt].cost)return;w.alloy-=TIERS[nt].cost;w.res={tier:nt,t:0};sfx('uihi');note(`Researching Tier ${nt}…`);ui(true)}
function select(v){if(!G||G.demo)return;if(v!=='ms')G.swAim=false;G.sel=v;sfx(v==='ms'?'ms':'click');ui(true)}
function setForm(f){if(typeof G.sel!=='number')return;if(setFormation(G.worlds[0],G.sel,f)){sfx('form');note(`${G.worlds[0].sq[G.sel].n}: reforming into ${FORMS[f].n}…`)}ui(true)}
function cycleEscort(){const w=G.worlds[0],m=w.ms,live=w.sq.map((q,i)=>q&&!q.dead?i:-1).filter(i=>i>=0),ord=[-1,...live],i=ord.indexOf(m.esc==null?-1:m.esc),nx=ord[(i+1)%ord.length];setEscort(w,nx);sfx('click');note(nx<0?'Mothership released: it holds position and takes move orders.':`Mothership escorting ${w.sq[nx].n}: it follows 300 behind the squad's line.`);ui(true)}
function armSW(){const w=G.worlds[0],m=w.ms;if(w.tier<4){sfx('deny');note(`Reach Tier 4 to ascend the mothership and unlock ${SW[w.race].n}.`);return}if(m.swCd>0){sfx('deny');note(`${SW[w.race].n} recharging: ${Math.ceil(m.swCd)} s.`);return}G.swAim=!G.swAim;sfx('uihi');note(G.swAim?`${SW[w.race].n}: click a target within ${SWR} of the mothership (Esc to cancel).`:'Superweapon cancelled.');ui(true)}
function ability(a){if(G.over)return;if(G.sel==='ms'&&(a==='brace'||a==='sw')){armSW();return}if(G.sel==='ms'&&(a==='burn'||a==='escort')){cycleEscort();return}if(G.sel==='ms'){const k=a==='volley'||a==='shield'?'shield':a==='rally'||a==='cloak'?'cloak':null;if(k){const m=G.worlds[0].ms;if(!msAbility(G.worlds[0],k)){sfx('deny');note(k==='shield'?(m.shieldT>0?'Shield is already up.':`Shield recharging: ${Math.ceil(m.shieldCd)} s.`):(m.cloakT>0?'Cloak is already active.':`Cloak recharging: ${Math.ceil(m.cloakCd)} s.`))}else callout(k==='shield'?'FLEET SHIELD UP':'CLOAK ENGAGED')}ui(true);return}if(typeof G.sel!=='number')return;useAb(G.worlds[0],G.sel,a);ui(true)}
const mmss=t=>`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,'0')}`;
function ui(force){if(!G||G.demo)return;const w=G.worlds[0];let sel=G.sel;
  $('al').textContent=Math.floor(w.alloy);const own=G.mines.filter(m=>m.owner===0).length;if(G.warnT&&G.t-G.warnT<.6){G.warnT=0;callout('ENEMY ATTACK WAVE INBOUND')}$('rate').textContent=`+${(Math.round(incomeOf(w)*10)/10)}/s`;
  const su=supUsed(w),sc=supCap(w);$('sup').textContent=`${su}/${sc}`;$('sup').style.color=su>=sc?'#ffd27f':'';$('tierv').textContent=w.tier+(w.res?' → '+w.res.tier:'');
  renderLog();  $('mn').textContent=`${own}/${G.mines.length}`;$('tm').textContent=mmss(G.t);$('tm').style.color=G.t>ESC?'#ff8a7a':'';$('pause').textContent=COMPACT?(G.paused?'▶':'❚❚'):G.paused?'Resume':'Pause';$('bldtog').classList.toggle('idle',!!G.idlePulse&&G.t-G.idlePulse<4);$('msg').textContent=G.msgT<6?G.msg:'';
  const cnt=k=>G.ships.filter(s=>s.w===0&&s.sq===k).length;
  if(sel==='units'){G.selU=(G.selU||[]).filter(s=>s.hp>0);if(!G.selU.length){G.sel=null;sel=null}}
  const sC=JSON.stringify([sel,G.mines.map(m=>[m.owner,!!colOf(m),colDone(m)]),w.sq.map(q=>[q.form,q.brokenT>0,q.lockF,!!q.dead]),w.sq.map((_,k)=>cnt(k)+'/'+lineCount(w,k)),w.alive,G.selU?G.selU.length:0,G.boxMode]);
  if(force||sC!==sigC){sigC=sC;
    $('tabs').innerHTML=w.sq.map((q0,k)=>q0.dead?'':`<button type="button" class="tab ${q0.det?'det':''} ${sel===k?'on':''} ${q0.brokenT>0?'broken':''}" data-s="${k}"><span>${k<3?k+1:k+2} · ${q0.det?'Det. '+q0.dn:q0.n}</span><small>${cnt(k)} ships · ${FORMS[q0.form].n}</small><span class="mb"><i data-mb="${k}"></i></span></button>`).join('')+
      `<button type="button" class="tab ${sel==='ms'?'on':''}" data-s="ms"><span>M · Mothership</span><small>hull <span data-hp>${Math.ceil(w.ms.hp/w.ms.max*100)}</span>%<span data-rep></span></small><span class="mb"><i data-mb="ms"></i></span></button>`+`<button type="button" class="tab selbtn ${G.boxMode?'on':''}" data-box="1" title="Pick individual ships: drag a box (or Shift-drag / Shift-click on desktop)"><span>◻ Select</span><small>${G.boxMode?'drag a box':'G · ships'}</small></button>`;
    const joinH=(skip)=>[0,1,2].filter(k=>k!==skip).map(k=>`<button type="button" class="act join" data-join="${k}">Join ${SQN[k]}</button>`).join('');
    if(typeof sel==='number'){const q=w.sq[sel];$('acts').innerHTML=FK.map(f=>{const lock=f==='testudo'?cnt(sel)<FORMS[f].min:FORMS[f].min>1&&lineCount(w,sel)<FORMS[f].min;return`<button type="button" class="act ${q.form===f?'on':''}" data-f="${f}" title="${FORMS[f].d}" ${lock?'style="opacity:.45"':''}><kbd>${FORMS[f].k}</kbd>${FORMS[f].s||FORMS[f].n}</button>`}).join('')+'<span class="sep"></span>'+
        AK.map(a=>`<button type="button" class="act" data-a="${a}" title="${AB[a].d}"><kbd>${AB[a].k}</kbd><span data-al="${a}">${AB[a].n}</span><i class="cd" data-cd="${a}"></i></button>`+(a==='volley'?`<button type="button" class="act" data-auto="1" title="Automatic volleys: the squad holds fire as enemies approach and releases a volley at 50% charge whenever most broadsides are in range, over and over."><kbd>A</kbd><span>Auto: off</span></button>`:'')).join('')+(sel>=3?'<span class="sep"></span>'+joinH(-1):'')}
    else if(sel==='units'){const n=G.selU.length;$('acts').innerHTML=`<p style="grid-column:1/-1;margin:.2em 0;color:#b6c3d2;font-size:.9em"><b style="color:var(--ink)">${n} ship${n>1?'s':''} selected.</b> Click or drag in space to send them as a new detachment, or move them into a squad.</p>`+joinH(-1)+`<button type="button" class="act join" data-newdet="1">New detachment</button>`}
    else if(String(sel).startsWith('mine')){const m=G.mines[+String(sel).slice(4)],cc=colOf(m),mine=m.owner===0;$('acts').innerHTML=`<p style="grid-column:1/-1;margin:.2em 0;color:#b6c3d2;font-size:.9em"><b style="color:var(--ink)">${m.name}</b>${m.rich>1?' <span style="color:#ffd27f">(rich: ×4 alloy and supply)</span>':''} · reserve <b>${Math.round(m.res)}</b> / ${m.res0} alloy${m.res<=0?' (depleted: supply only)':''} · ${m.owner==null?'Unclaimed. Keep ships inside its ring to claim it.':mine?(cc?(cc.bt<COL.time?'Colony under construction.':'Colony online: +'+COL.yield*m.rich+' alloy/s, +'+(m.rich>1?AURUMCOL:COL.sup)+' supply, orbital defence. Enemies must destroy it before they can capture the mine.'):'Your mine. Build a colony for more alloy, supply and an orbital defence turret.'):'Held by '+esc(G.worlds[m.owner].name)+(cc?'. Its colony must be destroyed before you can capture it.':'. Hold its ring to capture it.')}</p>${mine&&!cc?`<button type="button" class="act" data-col="${G.mines.indexOf(m)}" style="grid-column:1/5"><kbd>B</kbd>Build colony · ${colCost(m)} · ${COL.time}s</button>`:''}`}
    else $('acts').innerHTML=sel==='ms'?`<button type="button" class="act" data-a="shield" title="For ${MS.shT} s, your mothership and every ship within ${MS.shR} of it take half damage. Recharge ${MS.shCd} s."><kbd>Q</kbd><span>Shield</span><i class="cdm" data-cd="shield"></i></button><button type="button" class="act" data-a="cloak" title="For ${MS.clT} s, your mothership and ships within ${MS.clR} of it vanish: enemies cannot see or target them, and your supply lines are hidden from them. A ship that fires reveals itself; the mothership holds fire while cloaked. Recharge ${MS.clCd} s."><kbd>W</kbd><span>Cloak</span><i class="cdm" data-cd="cloak"></i></button><button type="button" class="act${w.ms.esc>=0?' on':''}" data-a="escort" title="Assign the mothership to a squad: it follows 300 behind that squad's line. Press again to cycle squads or release it. A direct move order also releases it."><kbd>E</kbd><span>${w.ms.esc>=0&&w.sq[w.ms.esc]?'Escort: '+esc(w.sq[w.ms.esc].n):'Escort: none'}</span></button><button type="button" class="act sw${w.tier<4?' dis':''}" data-a="sw" title="${esc(SW[w.race].n)} (Tier 4): ${esc(SW[w.race].d)} Range ${SWR}. Recharge ${SWCD} s. Press R, then click the target."><kbd>R</kbd><span>${esc(SW[w.race].n)}</span><i class="cdm" data-cd="sw"></i></button><p style="grid-column:5/-1;margin:.2em 0;color:#b6c3d2;font-size:.85em">Move: click or drag in space. Repairs ships in the green ring; main gun reaches ${MS.cr}. Self-repairs its hull whenever it hasn't been hit for ${MSREGENDELAY} s.</p>`:
      '<p style="grid-column:1/-1;margin:.2em 0;color:#b6c3d2;font-size:.9em">Select a squad (1–3) or the mothership (M). Then press where it should go, drag to set its facing, and release.</p>'}
  if(sel==='ms'){const m=w.ms;for(const[k,t,cd,T]of[['shield',m.shieldT,m.shieldCd,MS.shT],['cloak',m.cloakT,m.cloakCd,MS.clT]]){const b=document.querySelector(`[data-a="${k}"]`);if(!b)continue;const on=t>0,rd=!(cd>0);b.classList.toggle('on',on);b.classList.toggle('dis',!on&&!rd);const i=b.querySelector('[data-cd]');if(i)i.textContent=on?Math.ceil(t)+'s':rd?'ready':Math.ceil(cd)+'s'}{const b=document.querySelector('[data-a="sw"]');if(b){const i=b.querySelector('[data-cd]');b.classList.toggle('dis',w.tier<4||m.swCd>0);b.classList.toggle('on',!!G.swAim);if(i)i.textContent=w.tier<4?'Tier 4':G.swAim?'aim':m.swCd>0?Math.ceil(m.swCd)+'s':'ready'}}}
  const hpEl=document.querySelector('[data-hp]');if(hpEl)hpEl.textContent=Math.ceil(w.ms.hp/w.ms.max*100);const rp=document.querySelector('[data-rep]');if(rp)rp.textContent=w.ms.repairing?' · repairing':'';$('bld').classList.toggle('idle',!!G.idlePulse&&G.t-G.idlePulse<4);
  for(const el of document.querySelectorAll('[data-mb]')){const k=el.dataset.mb,v=k==='ms'?w.ms.hp/w.ms.max*100:w.sq[k].morale;el.style.width=cl(v,0,100)+'%';el.style.background=v>50?'#8ff0c4':v>30?'#ffd27f':'#ff5a4f'}
  if(typeof sel==='number'){const q=w.sq[sel];
    for(const el of document.querySelectorAll('[data-cd]')){const a=el.dataset.cd;el.style.width=(AB[a].cd&&q.cd[a]>0?q.cd[a]/AB[a].cd*100:0)+'%'}
    const vb=document.querySelector('[data-a="volley"]');if(vb){vb.classList.toggle('hold',q.hold);vb.querySelector('[data-al]').textContent=q.autoV?(q.hold?`Auto ${Math.round(q.charge*100)}%`:'Auto fire'):q.hold?`Fire ${Math.round(q.charge*100)}%`:'Hold fire'}const ab=document.querySelector('[data-auto]');if(ab){ab.classList.toggle('on',!!q.autoV);ab.querySelector('span').textContent=q.autoV?'Auto: on':'Auto: off'}
    for(const a of['burn','brace','rally']){const b=document.querySelector(`[data-a="${a}"]`);if(b)b.classList.toggle('on',a==='burn'?q.burnT>0:a==='brace'?q.braceT>0:q.rallyT>0)}
    $('status').innerHTML=`<span>Morale <b>${Math.round(q.morale)}</b>${q.morale<30&&q.brokenT<=0?' · wavering':''}${q.brokenT>0?` · <b style="color:#ff8a7a">broken, regrouping ${Math.ceil(q.brokenT)}s</b>`:''}</span><span>${q.reformT>0?`<b style="color:#ffd27f">Reforming ${Math.ceil(q.reformT)}s</b>`:`Cohesion <b style="color:${q.act?'#8ff0c4':'#ff8a7a'}">${Math.round(q.coh*100)}%</b>${q.act?'':' · no bonus'}`}</span><span>Facing <b>${q.lockF?'locked':'auto'}</b></span>`}
  else if(sel==='ms')$('status').innerHTML=`<span>Hull <b>${Math.ceil(w.ms.hp)}</b> / ${w.ms.max}</span><span>${w.ms.repairing?'<b style="color:#8ff0c4">Self-repairing +'+MSREGEN+'/s</b>':w.ms.hp>=w.ms.max?'Hull intact':G.t>900?'Reactor strain: no self-repair':'Under fire: repair resumes '+Math.max(0,Math.ceil(MSREGENDELAY-(G.t-(w.ms.lastHitT||-99))))+' s after the last hit'}</span>${w.ms.esc>=0&&w.sq[w.ms.esc]?'<span>Escorting <b>'+esc(w.sq[w.ms.esc].n)+'</b></span>':''}`;else $('status').innerHTML='';
  const nt=w.tier+1,tb=$('tierb');
  if(w.res){tb.innerHTML=`Researching Tier ${w.res.tier}… ${Math.ceil(TIERS[w.res.tier].time-w.res.t)}s<i style="width:${w.res.t/TIERS[w.res.tier].time*100}%"></i>`;tb.disabled=true}
  else if(TIERS[nt]){tb.innerHTML=`${nt===4?'Ascend mothership (Tier 4)':'Upgrade to Tier '+nt} · ${TIERS[nt].cost} · ${TIERS[nt].time}s`;tb.disabled=w.alloy<TIERS[nt].cost||!w.alive}else{tb.textContent='Tier 4 · Mothership ascended';tb.disabled=true}
  resUI(w,force);allyUI(force);
  const sB=JSON.stringify([w.deploy,w.queue.map(q=>q.type+q.sq),w.tier,SET.skin,(w.rs||[]).length]);
  if(force||sB!==sigB){sigB=sB;
    $('dep').innerHTML='<span>Deploy to</span>'+SQN.map((n,i)=>`<button type="button" data-d="${i}" class="${w.deploy===i?'on':''}">${n}</button>`).join('');
    $('units').innerHTML=unitsFor(w).map(k=>`<button type="button" class="ub ${U[k].uniq?'uq':''}" data-u="${k}" title="${uName(w,k)} (${U[k].names[0]}) · ${U[k].sup} supply. ${U[k].d} Strong vs ${U[k].good}. Weak vs ${U[k].bad}."><canvas width="112" height="64" data-ic="${k}"></canvas><span>${uShort(w,k)}</span><small>${costOf(w,k)} · ${U[k].time}s</small>${unlocked(w,k)?'':`<span class="lock">Tier ${U[k].t}</span>`}</button>`).join('');
    for(const k of $('units').querySelectorAll('canvas')){const t=k.dataset.ic;shipShot(k,t,w.race,w.col,skinName(w),56,32,t==='fighter'?44:t==='flag'||U[t].uniq?100:t==='cruiser'?84:66,0,false)}
    $('queue').innerHTML=w.queue.length?w.queue.map((q,i)=>`<button type="button" class="qc" data-q="${i}" title="Cancel and refund">${uShort(w,q.type)} → ${SQN[q.sq][0]} ✕<i data-p="${i}"></i></button>`).join(''):'<span class="qempty">Queue empty</span>'}
  for(const b of $('units').children){const why=canBuild(w,b.dataset.u);b.disabled=!!why&&why!=='locked'&&why!=='supply';b.style.opacity=why?'.55':''}
  $('qn').textContent=`${w.queue.length}/10`;{const nb=bays(w);w.queue.forEach((q,i)=>{const p=$('queue').querySelector(`[data-p="${i}"]`);if(!p)return;p.style.width=(i<nb?q.t/U[q.type].time*100:0)+'%';p.parentNode.classList.toggle('wait',i>=nb)})}
  $('worlds').innerHTML=G.worlds.map(o=>`<div class="wrow ${o.alive?'':'dead'}" style="--c:${o.col}"><i></i><span>${esc(o.name)}${o.i===0?' (you)':!foe(o.i,0)?' (ally)':' · '+o.pers}</span><small>${o.alive?G.ships.filter(s=>s.w===o.i).length+' · '+Math.ceil(o.ms.hp/o.ms.max*100)+'%':'out'}</small></div>`).join('')}
$('tabs').addEventListener('click',e=>{if(e.target.closest('[data-box]')){G.boxMode=!G.boxMode;ui(true);return}const b=e.target.closest('[data-s]');if(!b)return;const v=b.dataset.s==='ms'?'ms':+b.dataset.s;const again=G.sel===v;select(v);if(again)centerSel()});
$('acts').addEventListener('click',e=>{if(e.target.closest('[data-auto]')){toggleAuto();return}const j=e.target.closest('[data-join]'),nd=e.target.closest('[data-newdet]');if(j||nd){joinSel(j?+j.dataset.join:-1);return}const f=e.target.closest('[data-f]'),a=e.target.closest('[data-a]'),co=e.target.closest('[data-col]');if(f)setForm(f.dataset.f);else if(a)ability(a.dataset.a);else if(co)buildCol(+co.dataset.col)});
function buildCol(i){const w=G.worlds[0],m=G.mines[i];if(!m)return;if(w.alloy<colCost(m)){note(`A colony here costs ${colCost(m)} alloy.`);return}if(colonise(w,m)){sfx('build');note(`Building a colony on ${m.name}…`);sigC='';ui(true)}}
$('units').addEventListener('click',e=>{const b=e.target.closest('[data-u]');if(b)build(b.dataset.u)});
$('dep').addEventListener('click',e=>{const b=e.target.closest('[data-d]');if(b){G.worlds[0].deploy=+b.dataset.d;sfx('click');ui(true)}});
$('queue').addEventListener('click',e=>{const b=e.target.closest('[data-q]');if(!b)return;const w=G.worlds[0],q=w.queue[+b.dataset.q];if(!q)return;w.alloy+=q.c!=null?q.c:costOf(w,q.type);w.queue.splice(+b.dataset.q,1);ui(true)});
$('tierb').onclick=tierUp;
$('pause').onclick=()=>{if(G&&!G.over){G.paused=!G.paused;ui(true)}};
function toMenu(){if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});G=null;show('home')}
let quitArm=0;
$('quit').onclick=()=>{if(G&&!G.over&&!G.demo&&G.t>60){if(time-quitArm>3){quitArm=time;$('quit').textContent='Leave? Counts as defeat';setTimeout(()=>{if($('quit'))$('quit').textContent='Menu'},3000);return}
    record(false,'Abandoned')}toMenu();$('quit').textContent='Menu'};
$('fs').onclick=()=>{const el=$('game');try{if(document.fullscreenElement)document.exitFullscreen();else el.requestFullscreen().catch(()=>note('Full screen is not available here.'))}catch(e){note('Full screen is not available here.')}};
function centerSel(){const me=G.worlds[0];if(G.sel==='ms'){G.cam.x=me.ms.x;G.cam.y=me.ms.y}else if(G.sel==='units'&&G.selU&&G.selU.length){const c0=centroid(G.selU);G.cam.x=c0.x;G.cam.y=c0.y}else if(typeof G.sel==='number'){const q=me.sq[G.sel],ms=G.ships.filter(s=>s.w===0&&s.sq===G.sel),c0=centroid(ms)||q;G.cam.x=c0.x;G.cam.y=c0.y}}
function gradeOf(){const w=G.worlds[0],hp=sat(w.ms.hp/w.ms.max),eff=w.kills/Math.max(1,w.kills+w.lost),sp=sat((900-G.t)/540),mi=G.mines.filter(m=>m.owner===0).length/Math.max(1,G.mines.length),pv=Math.min(5,G.stats.perfect)/5;
  const parts=[['Mothership hull',hp,30],['Fleet efficiency',eff,25],['Speed of victory',sp,20],['Mines held',mi,15],['Perfect volleys',pv,10]],dm={Easy:.85,Normal:1,Hard:1.1}[G.diffName]||1;
  const score=Math.min(100,parts.reduce((a,[,v,m])=>a+v*m,0)*dm),g=score>=85?'S':score>=70?'A':score>=55?'B':'C';return{g,score,parts,dm}}
function record(win,how){if(G.recorded)return null;G.recorded=true;const me=G.worlds[0],ar=AIR[G.diffName]||1300,opp=G.worlds.filter(o=>foe(o.i,0));
  let sum=0;if(G.mode==='ffa'||G.mode==='custom'){for(const o of opp){const s=win?1:o.alive?0:1,e=1/(1+10**((ar-PROF.rating)/400));sum+=s-e}sum=sum/Math.max(1,opp.length)*1.6}
  else{const e=1/(1+10**((ar-PROF.rating)/400));sum=(win?1:0)-e}
  const K=PROF.games<10?40:24,delta=Math.round(K*sum),before=PROF.rating,rb=rankIdx(before);PROF.rating=Math.max(100,before+delta);PROF.games++;win?PROF.wins++:PROF.losses++;
  const gr=win?gradeOf():null;if(gr){const k=G.mode+'|'+G.diffName,pb=PROF.best[k];if(!pb||GORD[gr.g]>GORD[pb])PROF.best[k]=gr.g}
  PROF.hist.unshift({m:G.mode,n:G.worlds.length,d:G.diffName,r:win?'Victory':how||'Defeat',g:gr?gr.g:'–',dl:delta,t:Math.round(G.t),at:Date.now()});PROF.hist=PROF.hist.slice(0,12);saveProf();
  return{delta,before,after:PROF.rating,rankUp:rankIdx(PROF.rating)>rb,rankDown:rankIdx(PROF.rating)<rb,gr}}
const GCOL={S:'#ffd27f',A:'#8fd3ff',B:'#8ff0c4',C:'#b6c3d2'};
function end(win){G.over=true;const w=G.worlds[0];sfx(win?'win':'lose');callout(win?'VICTORY':'DEFEAT');const R0=record(win)||{delta:0,before:PROF.rating,after:PROF.rating,gr:win?gradeOf():null};
  const rk=RANKS[rankIdx(R0.after)][1],gr=R0.gr,sign=R0.delta>=0?'+':'';
  const bars=gr?gr.parts.map(([n,v,m])=>`<div class="gb"><span>${n}</span><i><b style="width:${Math.round(v*100)}%"></b></i><small>${Math.round(v*m)}/${m}</small></div>`).join(''):'';
  $('ov').innerHTML=`<div class="card endc"><div class="endtop">${gr?`<div class="grade" style="--g:${GCOL[gr.g]}">${gr.g}</div>`:''}<div><h2>${win?'VICTORY':'DEFEAT'}</h2><p>${win?'Every enemy mothership has been destroyed.':'Your mothership was destroyed.'}</p>
    <p class="cr">Command Rating <b>${R0.after}</b> <span style="color:${R0.delta>=0?'#8ff0c4':'#ff8a7a'}">${sign}${R0.delta}</span> · ${rk}</p>${R0.rankUp?`<p class="rk">Promoted to ${rk}</p>`:R0.rankDown?`<p class="rk dn">Demoted to ${rk}</p>`:''}</div></div>
  ${gr?`<div class="gbars">${bars}<p class="gnote">Score ${Math.round(gr.score)}/100${gr.dm!==1?` · ${G.diffName} difficulty ×${gr.dm}`:''} · S 85+ · A 70+ · B 55+ · C below</p></div>`:''}
  <p class="sm">Time ${mmss(G.t)} · Ships built ${w.built} · Lost ${w.lost} · Enemy destroyed ${w.kills} · Perfect volleys ${G.stats.perfect} · ${G.diffName}</p>${endStats()}
  <div class="row"><button class="go" type="button" id="again">Play again</button><button type="button" id="menu">Main menu</button></div></div>`;$('ov').hidden=false;
  if(R0.rankUp)setTimeout(()=>callout('PROMOTED: '+rk.toUpperCase()),1800);
  const mode=G.mode;$('again').onclick=()=>startMatch(mode);$('menu').onclick=toMenu;setTimeout(()=>$('again').focus(),30)}
function renderRecord(){const r=PROF.rating,i=rankIdx(r),nx=RANKS[i+1],lo=RANKS[i][0],pct=nx?sat((r-lo)/(nx[0]-lo))*100:100;
  const best=['1v1','ffa','custom'].map(m=>{const gs=Object.keys(DIFF).map(d=>{const g=PROF.best[m+'|'+d];return`<span class="bg" ${g?`style="color:${GCOL[g]}"`:''} title="${d}">${d[0]}: ${g||'–'}</span>`}).join('');return`<div><b>${MODEN[m]}</b>${gs}</div>`}).join('');
  const hist=PROF.hist.slice(0,6).map(h=>`<tr><td>${MODEN[h.m]}${h.m==='ffa'||h.m==='custom'?' ('+h.n+')':''}</td><td>${h.d}</td><td>${h.r}</td><td class="n" ${GCOL[h.g]?`style="color:${GCOL[h.g]};font-weight:700"`:''}>${h.g}</td><td class="n" style="color:${h.dl>=0?'#8ff0c4':'#ff8a7a'}">${h.dl>=0?'+':''}${h.dl}</td><td class="n">${mmss(h.t)}</td></tr>`).join('');
  if($('recsum'))$('recsum').textContent=`${RANKS[i][1]} · Command Rating ${r} · ${PROF.wins} wins`;
  $('record').innerHTML=`<div class="rec"><div class="recmain"><span>Command Rating</span><b>${r}</b><em>${RANKS[i][1]}</em><div class="rbar"><i style="width:${pct}%"></i></div><small>${nx?`${nx[0]-r} to ${nx[1]}`:'Highest rank reached'}</small>
    <p>${PROF.games} matches · ${PROF.wins} won · ${PROF.losses} lost</p></div><div class="recbest"><span>Best grades</span>${best}</div>
    <div class="rechist"><span>Recent matches</span>${hist?`<div class="scroll"><table class="stack"><thead><tr><th>Mode</th><th>Difficulty</th><th>Result</th><th class="n">Grade</th><th class="n">CR</th><th class="n">Time</th></tr></thead><tbody>${hist}</tbody></table></div>`:'<p style="color:var(--mut)">No matches yet. Your first result will appear here.</p>'}</div></div>`}
let resetArm=0;$('resetrec').onclick=()=>{if(time-resetArm>3){resetArm=time;$('resetrec').textContent='Click again to erase your record';return}Object.assign(PROF,{rating:1000,games:0,wins:0,losses:0,best:{},hist:[]});saveProf();renderRecord();$('resetrec').textContent='Record reset'};
/* ================= INPUT ================= */
const toW=(sx,sy)=>({x:(sx-VW/2)/G.cam.z+G.cam.x,y:(sy-VH/2)/G.cam.z/YK()+G.cam.y});
const ptrs=new Map();let pinch=null;
function inMini(sx,sy){const{m,x0,y0}=mini();return sx>=x0&&sx<=x0+m&&sy>=y0&&sy<=y0+m}
function miniJump(sx,sy){const{m,x0,y0,S}=mini();G.cam.x=(sx-x0-m/2)/S;G.cam.y=(sy-y0-m/2)/S}
function hitOwn(w){const me=G.worlds[0];if(!me.alive)return null;if(hyp(me.ms.x-w.x,me.ms.y-w.y)<MS.r)return'ms';
  if(typeof G.sel!=='number'&&G.sel!=='ms'&&G.sel!=='units')for(let i=0;i<G.mines.length;i++){const m=G.mines[i];if(hyp(m.x-w.x,m.y-w.y)<m.r+20)return'mine'+i}
  let hit=null,hd=1e9;query(w.x,w.y,120,s=>{if(s.w!==0)return;const d=hyp(s.x-w.x,s.y-w.y);if(d<Math.max(U[s.type].len*.7,16/G.cam.z)&&d<hd){hd=d;hit=s}});if(hit)return hit.sq;
  for(let k=0;k<me.sq.length;k++){const q=me.sq[k];if(!q.dead&&hyp(q.x-w.x,q.y-w.y)<30)return k}return null}
let logShown=-1,logOpen=false;
function renderLog(force){if(!G||G.demo)return;const L=G.log||[],ol=$('logl');if(!ol)return;
  if(force||L.length!==logShown){logShown=L.length;const items=logOpen?L.slice(-80):L.slice(-4);ol.innerHTML=items.map(e=>`<li class="${e.me?'me':''}" style="--c:${/^#[0-9a-f]{3,8}$/i.test(e.c)?e.c:'#8a97a8'}" data-t="${e.t}"><time>${mmss(e.t)}</time>${esc(e.m)}</li>`).join('');if(logOpen)ol.scrollTop=ol.scrollHeight}
  if(!logOpen)for(const li of ol.children){const age=G.t-(+li.dataset.t);li.style.opacity=age>10?0:age>7?(10-age)/3:1}
  $('logn').textContent=!logOpen&&G.logNew?G.logNew:''}
function toggleLog(){logOpen=!logOpen;$('log').classList.toggle('open',logOpen);$('logbtn').setAttribute('aria-expanded',logOpen);if(logOpen&&G)G.logNew=0;renderLog(true)}
$('logbtn').onclick=toggleLog;
let COMPACT=false;
function layoutHUD(){const st=$('stage');if(!st)return;const coarse=TOUCHDEV(),sm=innerHeight<=560||innerWidth<=820||(coarse&&Math.min(innerWidth,innerHeight)<700);st.classList.toggle('tablet',coarse&&!sm);st.classList.toggle('touch',coarse||sm);
  if(sm!==COMPACT){COMPACT=sm;st.classList.toggle('compact',sm);const L=sm?{pause:'❚❚',fs:'⤢',quit:'☰'}:{pause:G&&G.paused?'Resume':'Pause',fs:'Full screen',quit:'Menu'};for(const k in L){const b=$(k);if(b){b.textContent=L[k];b.title={pause:'Pause',fs:'Full screen',quit:'Menu'}[k]}}const os=document.querySelector('.tr .openset');if(os){os.textContent=sm?'⚙':'Settings';os.title='Settings'}}
  st.classList.toggle('portrait',sm&&innerHeight>innerWidth);requestAnimationFrame(()=>{if(G)st.style.setProperty('--mm',mini().m+'px')})}
{const tr=document.querySelector('.tr');if(tr&&window.ResizeObserver)new ResizeObserver(()=>{const st=$('stage');if(st)st.style.setProperty('--trh',(tr.offsetTop+tr.offsetHeight)/parseFloat(getComputedStyle(st).fontSize)+'em')}).observe(tr)}
{const bc=document.querySelector('.bc');if(bc&&window.ResizeObserver)new ResizeObserver(()=>{const st=$('stage');if(st)st.style.setProperty('--bch',bc.offsetHeight/parseFloat(getComputedStyle(st).fontSize)+'em')}).observe(bc)}
addEventListener('resize',layoutHUD);addEventListener('orientationchange',layoutHUD);
function setBuild(o){$('bld').classList.toggle('open',o);$('bldtog').setAttribute('aria-expanded',o);$('bldtog').textContent=o?'Close':'Build'}
$('bldtog').onclick=()=>{const o=!$('bld').classList.contains('open');setBuild(o);if(o&&$('allyp')&&!$('allyp').hidden){$('allyp').hidden=true;allyUI(true)}};
function toggleAuto(){if(typeof G.sel!=='number')return;const q=G.worlds[0].sq[G.sel];if(!q)return;q.autoV=!q.autoV;if(!q.autoV){q.hold=false;q.charge=0}sfx('ui');note(`${q.n}: automatic volleys ${q.autoV?'on':'off'}.`);ui(true)}
function joinSel(k){const me=G.worlds[0];let ships=[];if(G.sel==='units')ships=G.selU||[];else if(typeof G.sel==='number'&&G.sel>=3)ships=G.ships.filter(s=>s.w===0&&s.sq===G.sel);if(!ships.length)return;
  if(k<0){const d=detach(me,ships);if(d<0){note(`You can have up to ${MAXDET} detachments.`);sfx('deny');return}G.selU=null;select(d);note(`${ships.length} ships formed ${me.sq[d].n}.`);return}
  assignShips(me,ships,k);G.selU=null;note(`${ships.length} ship${ships.length>1?'s':''} joined ${SQN[k]}.`);select(k)}
function boxSelect(g,add){const a=toW(Math.min(g.sx,g.ex),Math.min(g.sy,g.ey)),b=toW(Math.max(g.sx,g.ex),Math.max(g.sy,g.ey));let pick=G.ships.filter(s=>s.w===0&&s.x>=a.x&&s.x<=b.x&&s.y>=a.y&&s.y<=b.y);
  if(hyp(g.ex-g.sx,g.ey-g.sy)<8){const w=toW(g.sx,g.sy);let hit=null,hd=1e9;query(w.x,w.y,120,s=>{if(s.w!==0)return;const d=hyp(s.x-w.x,s.y-w.y);if(d<Math.max(U[s.type].len*.7,16/G.cam.z)&&d<hd){hd=d;hit=s}});pick=hit?[hit]:[]}
  let cur=add&&G.sel==='units'?(G.selU||[]):[];for(const s of pick){const i=cur.indexOf(s);if(i>=0&&pick.length===1)cur.splice(i,1);else if(i<0)cur.push(s)}
  if(cur.length){G.selU=cur;G.sel='units';sfx('click')}else if(!add){G.selU=null}ui(true)}
function commit(g){const me=G.worlds[0];if(!me.alive||G.over)return;const x=cl(g.wx,-G.B+100,G.B-100),y=cl(g.wy,-G.B+100,G.B-100);if(G.swAim){G.swAim=false;fireSW(me,x,y);ui(true);return}if(G.allyAim){const a=G.allyAim;G.allyAim=null;if(giveOrder(a.i,a.k,x,y))G.ping={x,y,t:0};allyUI(true);return}
  if(G.sel==='units'){const sh=(G.selU||[]).filter(s=>s.hp>0);if(!sh.length)return;const c=centroid(sh),k=detach(me,sh,x,y,g.drag?g.f:Math.atan2(y-c.y,x-c.x));if(k<0){note(`You can have up to ${MAXDET} detachments.`);sfx('deny');return}me.sq[k].lockF=!!g.drag;G.selU=null;G.sel=k;note(`${sh.length} ship${sh.length>1?'s':''} detached as ${me.sq[k].n}.`)}
  else if(G.sel==='ms'){if(me.ms.esc>=0){me.ms.esc=-1;note('Mothership released from escort.')}me.ms.tx=x;me.ms.ty=y}else if(typeof G.sel==='number'){const q=me.sq[G.sel];if(q.brokenT>0){note(`${q.n} is broken and regrouping.`);return}
    q.x=x;q.y=y;if(g.drag){q.f=g.f;q.lockF=true}else q.lockF=false}else return;G.ping={x,y,t:0};sfx('click');ui(true)}
cv.addEventListener('pointerdown',e=>{if(!G||G.demo)return;cv.setPointerCapture(e.pointerId);ptrs.set(e.pointerId,{x:e.offsetX,y:e.offsetY});
  if(ptrs.size===2){const[a,b]=[...ptrs.values()];pinch={d:hyp(a.x-b.x,a.y-b.y)||1,z:G.cam.z,mx:(a.x+b.x)/2,my:(a.y+b.y)/2};gest=null;return}
  const sx=e.offsetX,sy=e.offsetY;if(inMini(sx,sy)){gest={type:'mini'};miniJump(sx,sy);return}
  const w=toW(sx,sy),hasSel=G.sel!=null&&!String(G.sel).startsWith('mine')&&G.worlds[0].alive;
  if(e.button===0&&(e.shiftKey||G.boxMode)){gest={type:'box',sx,sy,ex:sx,ey:sy,add:e.shiftKey};G.box=gest;gest.lx=sx;gest.ly=sy;return}
  if(e.button===1)gest={type:'pan'};else if(e.button===2)gest=hasSel?{type:'order',wx:w.x,wy:w.y,sx,sy}:{type:'pan'};
  else{const hit=hitOwn(w);if(hit!=null)gest={type:'sel',hit,sx,sy};else if(hasSel)gest={type:'order',wx:w.x,wy:w.y,sx,sy};else gest={type:'pan'}}
  gest.lx=sx;gest.ly=sy});
cv.addEventListener('pointermove',e=>{mouse={x:e.offsetX,y:e.offsetY};const p=ptrs.get(e.pointerId);if(!p||!G)return;const nx=e.offsetX,ny=e.offsetY;
  if(pinch&&ptrs.size===2){p.x=nx;p.y=ny;const[a,b]=[...ptrs.values()];const mx=(a.x+b.x)/2,my=(a.y+b.y)/2;G.cam.z=cl(pinch.z*hyp(a.x-b.x,a.y-b.y)/pinch.d,.1,2.5);G.cam.x-=(mx-pinch.mx)/G.cam.z;G.cam.y-=(my-pinch.my)/G.cam.z/YK();pinch.mx=mx;pinch.my=my;return}
  if(gest&&gest.type==='box'){gest.ex=nx;gest.ey=ny;return}
  if(gest){if(gest.type==='mini')miniJump(nx,ny);else if(gest.type==='pan'){G.cam.x-=(nx-gest.lx)/G.cam.z;G.cam.y-=(ny-gest.ly)/G.cam.z/YK()}
    else if(gest.type==='order'){if(hyp(nx-gest.sx,ny-gest.sy)>14){const w=toW(nx,ny);gest.drag=true;gest.f=Math.atan2(w.y-gest.wy,w.x-gest.wx)}}
    else if(gest.type==='sel'&&hyp(nx-gest.sx,ny-gest.sy)>10){if(G.sel!=null){const w=toW(gest.sx,gest.sy);gest={type:'order',wx:w.x,wy:w.y,sx:gest.sx,sy:gest.sy}}else gest={type:'pan'}}
    gest.lx=nx;gest.ly=ny}});
const up=e=>{if(!ptrs.has(e.pointerId))return;ptrs.delete(e.pointerId);if(ptrs.size<2)pinch=null;if(!gest||ptrs.size)return;const g=gest;gest=null;if(e.type!=='pointerup')return;
  G.box=null;if(g.type==='box'){boxSelect(g,g.add);if(G.boxMode&&G.sel==='units'&&matchMedia('(pointer:coarse)').matches)G.boxMode=false;return}
  if(g.type==='sel')select(g.hit);else if(g.type==='order')commit(g)};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);cv.addEventListener('contextmenu',e=>e.preventDefault());
cv.addEventListener('pointerleave',()=>{mouse=null});
cv.addEventListener('wheel',e=>{if(!G||G.demo)return;e.preventDefault();const b=toW(e.offsetX,e.offsetY);G.cam.z=cl(G.cam.z*Math.exp(-e.deltaY*.0015),.1,2.5);const a=toW(e.offsetX,e.offsetY);G.cam.x+=b.x-a.x;G.cam.y+=b.y-a.y},{passive:false});
const keys={};
addEventListener('keydown',e=>{if(!G||G.demo||$('game').hidden||!$('set').hidden)return;if(e.target.closest&&e.target.closest('button')&&(e.key===' '||e.key==='Enter'))return;keys[e.key]=true;const k=e.key.toLowerCase();
  if(e.key==='Tab'){e.preventDefault();const order=[0,1,2,'ms'],i=order.indexOf(G.sel);select(order[(i+1)%4]);return}
  if(k>='1'&&k<='3'){const v=+k-1,again=lastKey.k===k&&time-lastKey.t<.4;select(v);if(again)centerSel();lastKey={k,t:time}}
  else if(k==='4'||k==='m'){const again=G.sel==='ms';select('ms');if(again)centerSel()}
  else if(k>='5'&&k<='9'){const v=+k-2,q=G.worlds[0].sq[v];if(q&&!q.dead){const again=G.sel===v;select(v);if(again)centerSel()}}
  else if(e.key==='Escape'&&G.swAim){G.swAim=false;note('Superweapon cancelled.');ui(true)}
  else if(e.key==='Escape'&&G.allyAim){G.allyAim=null;note('Ally order cancelled.');allyUI(true)}
  else if(e.key==='Escape'){G.selU=null;G.boxMode=false;select(null)}
  else if(k==='g'){G.boxMode=!G.boxMode;ui(true)}
  else if(k==='j')toggleLog()
  else if(k==='a')toggleAuto()
  else if(k==='z')setForm('line');else if(k==='x')setForm('spear');else if(k==='c')setForm('pincer');else if(k==='v')setForm('square');else if(k==='t')setForm('testudo');
  else if(k==='q')ability('volley');else if(k==='w')ability('rally');else if(k==='e')ability('burn');else if(k==='r')ability('brace');
  else if(k===' '){e.preventDefault();$('pause').click()}else if(k==='escape'){G.sel=null;gest=null;ui(true)}else if(k==='+'||k==='='){G.cam.z=cl(G.cam.z*1.2,.1,2.5)}else if(k==='-'){G.cam.z=cl(G.cam.z/1.2,.1,2.5)}
  else if(k==='b'&&String(G.sel).startsWith('mine'))buildCol(+String(G.sel).slice(4));
  else if(k==='k'){allyToggle()}
  else if(k==='h'){const m=G.worlds[0].ms;G.cam.x=m.x;G.cam.y=m.y}else if(k==='l'&&G.lastAlert){G.cam.x=G.lastAlert.x;G.cam.y=G.lastAlert.y}else if(k==='?'||k==='/'||e.key==='F1'){e.preventDefault();$('keys').hidden=!$('keys').hidden}else if(k==='f')$('fs').click();
  if(e.key.startsWith('Arrow'))e.preventDefault()});
addEventListener('keyup',e=>{keys[e.key]=false});

/* ================= LOOP ================= */
let demoPending=false;
let errN=0,errLast='',slowT=0,perfK=1;
function reportErr(e){errN++;const m=(e&&e.message)||String(e);console.error(e);if(m!==errLast&&G&&!G.demo){errLast=m;try{note('Recovered from an error: '+m)}catch(_){}}}
let pfA=10,pfT=0;
// v1.8: frame cap so phones run cooler: 60 fps on touch devices, 30 with Battery saver (average rate is exact on 90/120 Hz screens)
let nextF=0;
function loop(now){requestAnimationFrame(loop);const cap=SET.bat?30:TDEV?60:0;if(cap){const iv=1000/cap;if(now<nextF-1.5)return;nextF=Math.max(nextF+iv,now-iv)}
  const rdt=Math.min(.05,(now-last)/1000);last=now;const t0=performance.now();try{frame(rdt)}catch(e){reportErr(e)}
  // v1.5: adaptive quality: drop one quality step during very heavy battles, restore when it eases (never saved)
  if(G&&!G.demo){pfA=pfA*.95+(performance.now()-t0)*.05;if(!G.perfLow&&pfA>22&&G.ships.length>250){pfT+=rdt;if(pfT>3){G.perfLow=true;pfT=0}}else if(G.perfLow&&pfA<12){pfT+=rdt;if(pfT>8){G.perfLow=false;pfT=0}}else pfT=0}}
let skipF=false;
function frame(rdt){if(D3wait)return;if(G&&G.demo&&TDEV&&!SET.bat){skipF=!skipF;if(skipF)return;rdt=Math.min(.1,rdt*2)}time+=rdt;try{music()}catch(e){}
  if(rdt>=.045&&G&&!G.demo&&!G.paused){slowT+=rdt;if(slowT>3&&perfK>.35){perfK*=.6;slowT=0;note('Heavy battle: effects reduced to keep the game smooth.')}}else slowT=Math.max(0,slowT-rdt*.5);
  const gv=!$('game').hidden,hv=!$('home').hidden;
  if(gv&&G&&!G.demo){target(cv);const ps=700/G.cam.z*rdt;if(keys.ArrowLeft)G.cam.x-=ps;if(keys.ArrowRight)G.cam.x+=ps;if(keys.ArrowUp)G.cam.y-=ps;if(keys.ArrowDown)G.cam.y+=ps;
    if(SET.edge&&mouse&&!gest&&!G.paused){const e=18;if(mouse.x<e)G.cam.x-=ps;else if(mouse.x>VW-e)G.cam.x+=ps;if(mouse.y<e)G.cam.y-=ps;else if(mouse.y>VH-e)G.cam.y+=ps}
    G.cam.x=cl(G.cam.x,-G.B,G.B);G.cam.y=cl(G.cam.y,-G.B,G.B);
    if(G.ending){G.cam.x+=(G.ending.x-G.cam.x)*Math.min(1,rdt*2.5);G.cam.y+=(G.ending.y-G.cam.y)*Math.min(1,rdt*2.5);G.cam.z+=(.6-G.cam.z)*Math.min(1,rdt*2)}
    const dt=rdt*SET.speed*(G.ending?.4:1);if(dt>.034){update(dt/2);update(dt/2)}else update(dt);uiT+=rdt;if(uiT>.15){uiT=0;ui()}draw()}
  else if(hv&&hcv.getBoundingClientRect().bottom>0){if(!G||!G.demo){if(!demoPending){demoPending=true;setTimeout(()=>{if(!$('home').hidden&&(!G||!G.demo))startDemo();demoPending=false},60)}}
    else{target(hcv);update(rdt);G.focusT-=rdt;if(G.focusT<=0)pickFocus(false);const f=G.focus;if(f){G.cam.x+=(f.x-G.cam.x)*Math.min(1,rdt*.5);G.cam.y+=(f.y-G.cam.y)*Math.min(1,rdt*.5)}G.cam.z+=((G.zt||.6)-G.cam.z)*Math.min(1,rdt*.3);
      draw();if(G.restart)startDemo()}}}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&G&&!G.demo&&!G.over&&!G.paused&&!$('game').hidden){G.paused=true;G.autoPaused=true;note('Paused while the tab was hidden. Press Space to resume.')}});
layoutHUD();hangar();renderRecord();
/* v1.5 end-of-match summary: every world's record and a fleet-size timeline */
function endStats(){const W=G.worlds,H=(G.hist||[]).concat([W.map(w=>w.alive?supUsed(w):0)]);
  const rows=W.map(w=>`<tr><td><i style="background:${esc(w.col)}"></i>${esc(w.name)}${w.i===0?' (you)':''}</td><td>${esc(w.race)}</td><td>${w.alive?'Alive':'Destroyed'}</td><td>${w.built}</td><td>${w.kills}</td><td>${w.lost}</td><td>T${w.tier}</td><td>${(w.rs||[]).length}/${RESR.length}</td><td>${w.swN||0}</td></tr>`).join('');
  let svg='';if(H.length>1){const mx=Math.max(20,...H.flat()),Wd=600,Ht=120;svg=`<svg class="tline" viewBox="0 0 ${Wd} ${Ht+16}" preserveAspectRatio="none" role="img" aria-label="Fleet size over time">`+
    [.25,.5,.75,1].map(f=>`<line x1="0" x2="${Wd}" y1="${Ht-f*Ht}" y2="${Ht-f*Ht}" stroke="rgba(255,255,255,.08)"/>`).join('')+
    W.map((w,j)=>`<polyline fill="none" stroke="${esc(w.col)}" stroke-width="${j===0?3:1.8}" stroke-linejoin="round" points="${H.map((h,k)=>`${(k/(H.length-1)*Wd).toFixed(1)},${(Ht-(h[j]||0)/mx*Ht+2).toFixed(1)}`).join(' ')}"/>`).join('')+
    `<text x="0" y="${Ht+14}" fill="#9fb0c4" font-size="11">0:00</text><text x="${Wd}" y="${Ht+14}" fill="#9fb0c4" font-size="11" text-anchor="end">${mmss(G.t)}</text></svg>`}
  return `<details class="estats" open><summary>Battle report</summary>${svg?'<p class="tl2">Fleet size (supply used) over time</p>'+svg:''}<div class="scroll"><table><thead><tr><th>World</th><th>Race</th><th>Status</th><th>Built</th><th>Kills</th><th>Lost</th><th>Tier</th><th>Research</th><th>Superweapon</th></tr></thead><tbody>${rows}</tbody></table></div></details>`}

/* v1.5 ally orders panel (top right): pick one ally, then an order */
let sigA='';
function allyToggle(){if(!G||G.demo||!allies().length)return;const p=$('allyp');p.hidden=!p.hidden;
  // v1.5.2: on phones the two panels share the screen, so opening ally orders closes Production
  if(!p.hidden&&$('stage').classList.contains('compact')&&$('bld').classList.contains('open'))setBuild(false);sfx('click');allyUI(true)}
function allyUI(force){const b=$('allyb'),p=$('allyp');if(!b||!G||G.demo)return;const al=allies();b.hidden=!al.length;if(!al.length){p.hidden=true;return}
  if(G.allyPick==null||!allyOf(G.allyPick))G.allyPick=al[0].i;b.textContent=`Ally orders ${p.hidden?'▾':'▴'}`;if(p.hidden)return;
  const w=G.worlds[G.allyPick],me=G.worlds[0],o=w.order,sig=JSON.stringify([al.map(a=>a.i+(a.order?a.order.k+a.order.sq:'')),G.allyPick,G.allyAim&&G.allyAim.k,me.sq.map(q=>q.dead?0:1)]);if(!force&&sig===sigA)return;sigA=sig;
  p.innerHTML=`<div class="ar">${al.map(a=>`<button type="button" data-ap="${a.i}" class="${a.i===G.allyPick?'on':''}"><i style="background:${esc(a.col)}"></i>${esc(a.name)}</button>`).join('')}</div>
   <small>${o?`Current: ${AORD[o.k]}${o.k==='follow'&&me.sq[o.sq]?' '+esc(me.sq[o.sq].n):''}`:'Current: its own plan'}</small>
   <div class="ar"><button type="button" data-ao="defend" class="${G.allyAim&&G.allyAim.k==='defend'?'on':''}">Defend</button><button type="button" data-ao="attack" class="${G.allyAim&&G.allyAim.k==='attack'?'on':''}">Attack</button><button type="button" data-ao="release">Release</button></div>
   <div class="ar"><span class="fl">Follow</span>${me.sq.map((q,k)=>q.dead||k>2?'':`<button type="button" data-af="${k}" class="${o&&o.k==='follow'&&o.sq===k?'on':''}">${esc(q.n)}</button>`).join('')}</div>`}
$('allyb').addEventListener('click',allyToggle);
$('allyp').addEventListener('click',e=>{if(!G)return;const p=e.target.closest('[data-ap]'),o=e.target.closest('[data-ao]'),f=e.target.closest('[data-af]');
  if(p){G.allyPick=+p.dataset.ap;G.allyAim=null;sfx('click')}
  else if(o){const k=o.dataset.ao;if(k==='release'){giveOrder(G.allyPick,'release');G.allyAim=null}else{G.allyAim={i:G.allyPick,k};G.swAim=false;note(`${AORD[k]}: click the spot on the map for ${G.worlds[G.allyPick].name} (Esc to cancel).`);sfx('uihi')}}
  else if(f){giveOrder(G.allyPick,'follow',0,0,+f.dataset.af);G.allyAim=null}allyUI(true)});

/* v1.5.1 touch: stop the page scrolling, pinch-zooming or double-tap-zooming while a battle is on screen */
function setGameMode(on){document.documentElement.classList.toggle('ingame',on);if(VPN)VPN.content=on?'width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover':VP0;if(on)scrollTo(0,0)}
const inGame=()=>document.documentElement.classList.contains('ingame');
const scrollOK=e=>e.target&&e.target.closest&&e.target.closest('.resp,#bld,.br,#logl,#ov .card,#set .card,.tabs,.acts,.allyp');
for(const ev of['gesturestart','gesturechange','gestureend'])document.addEventListener(ev,e=>{if(inGame())e.preventDefault()},{passive:false});
document.addEventListener('touchmove',e=>{if(!inGame())return;if(e.touches.length>1||!scrollOK(e))e.preventDefault()},{passive:false});
document.addEventListener('dblclick',e=>{if(inGame())e.preventDefault()},{passive:false});
document.addEventListener('contextmenu',e=>{if(inGame()&&e.target.closest&&e.target.closest('#game'))e.preventDefault()});

/* v1.5 research panel */
let sigR='';
function resUI(w,force){const rb=$('resb'),rp=$('resp');if(!rb)return;const row=resRow(w),L=w.lab;
  if(L){rb.innerHTML=`Researching ${RNAME[L.key]}… ${Math.ceil(RESR[L.row].t-L.t)}s<i style="width:${L.t/RESR[L.row].t*100}%"></i>`}else rb.innerHTML=row>=RESR.length?'Research · complete':`Research · step ${row+1} of ${RESR.length}${rp.hidden?' ▸':' ▾'}`;
  if(rp.hidden)return;const sig=JSON.stringify([w.rs,L&&L.key,RESR[row]&&w.alloy>=RESR[row].c,rp.hidden]);if(!force&&sig===sigR)return;sigR=sig;
  rp.innerHTML=RESR.map((R0,i)=>{const done=i<row,cur=i===row,pick=(w.rs||[])[i];
    return `<div class="rrow ${done?'done':cur?'cur':'next'}"><b>${i+1}</b>${R0.o.map(k=>{const on=done&&pick===k,act=cur&&!L;return `<button type="button" class="${on?'on':''}" ${act?`data-r="${k}"`:'disabled'} title="${esc(RDESC[k])}${R0.o.length>1?' Choose one option in this row.':''}">${RNAME[k]}${cur&&L&&L.key===k?' …':''}</button>`}).join('')}<small>${done?'':R0.c+' · '+R0.t+'s'}</small></div>`}).join('')+'<p class="rnote">One research at a time, in order. In rows with three options, choose one.</p>'}
$('resb').addEventListener('click',()=>{const rp=$('resp');rp.hidden=!rp.hidden;sfx('click');ui(true)});
$('resp').addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(!b)return;const w=G.worlds[0];if(startRes(w,b.dataset.r)){sfx('uihi');note(`Researching ${RNAME[b.dataset.r]}…`)}else{sfx('deny');note(w.lab?'Research already in progress.':`Not enough alloy: ${RESR[resRow(w)].c} needed.`)}ui(true)});

requestAnimationFrame(loop);
