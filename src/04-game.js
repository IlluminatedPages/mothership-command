/* ================= MATCH SETUP ================= */
const MAXDET=6;
function detach(w,ships,x,y,f){ships=ships.filter(s=>s.hp>0&&s.w===w.i);if(!ships.length)return-1;let k=-1;for(let i=3;i<w.sq.length;i++)if(w.sq[i].dead){k=i;break}
  if(k<0){if(w.sq.length>=3+MAXDET)return-1;k=w.sq.length}const c=centroid(ships),q=mkSquad('Detachment '+(k-2),x==null?c.x:x,y==null?c.y:y,f==null?Math.atan2((y==null?c.y:y)-c.y,(x==null?c.x:x)-c.x)||0:f);q.det=true;q.dn=k-2;q.born=G.t;w.sq[k]=q;
  for(const s of ships){s.sq=k}q.reformT=1;return k}
function assignShips(w,ships,k){const q=w.sq[k];if(!q||q.dead)return false;for(const s of ships)if(s.hp>0&&s.w===w.i){s.sq=k}q.reformT=Math.max(q.reformT,1.5);return true}
const sqName=(w,k)=>w.sq[k]?w.sq[k].n:'?';
function mkSquad(n,x,y,f){return{n,x,y,f,form:'line',reformT:0,coh:1,act:true,turnT:0,formCd:0,hold:false,autoV:true,charge:0,morale:100,cd:{rally:0,burn:0,brace:0},burnT:0,braceT:0,rallyT:0,brokenT:0,lockF:false,noHit:9,lastFire:-99,fightT:0}}
function buildMatch(mode,demo){nid=1;let ids,teams,pos,mines,B;
  const pr=demo?Math.floor(R()*WP.length):Math.max(0,WP.findIndex(p=>p.name===SET.race)),oth=WP.map((_,i)=>i).filter(i=>i!==pr).sort(()=>R()-.5);
  if(mode==='1v1'){ids=[pr,oth[0]];teams=[0,1];pos=[[-1900,0],[1900,0]];mines=[[0,0],[0,-1300],[0,1300]];B=3000}
  else if(mode==='2v2'){ids=[pr,oth[0],oth[1],oth[2]];teams=[0,0,1,1];pos=[[-1900,-950],[-1900,950],[1900,-950],[1900,950]];mines=[[0,0],[0,-1700],[0,1700],[-700,0],[700,0]];B=3100}
  else if(mode==='custom'&&!demo){const sl=CUSTOM.slots.slice(0,8);ids=sl.map((c,i)=>i===0?pr:Math.max(0,WP.findIndex(p=>p.name===c.race)));teams=sl.map((c,i)=>c.team==null?100+i:c.team);const n=ids.length,Rr=Math.max(1900,n*560);
    const order=sl.map((c,i)=>i).sort((a,b)=>(teams[a]-teams[b])||(a-b)),seat={};order.forEach((i,r)=>seat[i]=r);
    pos=ids.map((_,i)=>{const a=PI+seat[i]*TAU/n;return[Math.cos(a)*Rr,Math.sin(a)*Rr]});mines=[[0,0]];for(let i=0;i<n;i++){const a=PI+(i+.5)*TAU/n;mines.push([Math.cos(a)*Rr*.6,Math.sin(a)*Rr*.6])}B=Rr+1000}
  else{const n=demo?demo:ffaN;ids=[pr,...oth].slice(0,n);teams=ids.map((_,i)=>i);const Rr=Math.max(1900,n*560);
    pos=ids.map((_,i)=>{const a=PI+i*TAU/n;return[Math.cos(a)*Rr,Math.sin(a)*Rr]});mines=[[0,0]];for(let i=0;i<n;i++){const a=PI+(i+.5)*TAU/n;mines.push([Math.cos(a)*Rr*.6,Math.sin(a)*Rr*.6])}B=Rr+1000}
  // v1.8: in two-world battles each world also has a mine of its own beside its home planet, so losing the first clash over the centre no longer ends the match
  if(ids.length===2)pos.forEach(([x,y])=>{const d=hyp(x,y)||1,ux=-x/d,uy=-y/d;mines.push([x+ux*HOMEMINE[0]-uy*HOMEMINE[1],y+uy*HOMEMINE[0]+ux*HOMEMINE[1]])});
  const pk=Object.keys(PERS),diff=demo?DIFF.Normal:(DIFF[SET.diff]||DIFF.Normal);
  G={mode,B,t:0,claim:demo?20:SET.claim,diff,demo:!!demo,worlds:[],ships:[],mis:[],tr:[],pt:[],mines:mines.map(([x,y],i)=>({x,y,r:i?46:82,ring:i?MR:400,rich:i?1:RICH,res:i?MRES:ARES,res0:i?MRES:ARES,name:i?MNAMES[(i-1)%MNAMES.length]:'Aurum',owner:null,cl:null,prog:0,rot:R()*TAU,vr:(R()-.5)*.12*(i?1:.4),seed:i*7+3})),
    sel:demo?null:0,cam:{x:0,y:0,z:.55},paused:false,over:false,msg:'',msgT:9,ping:null,alertT:-99,lastHp:MS.hp,combat:0,escNoted:false,shake:0,view:{x0:-1e9,x1:1e9,y0:-1e9,y1:1e9},sector:SET.sector,hot:null,focusT:0,stats:{perfect:0,volleys:0},diffName:demo?'Normal':SET.diff,recorded:false};
  ids.forEach((id,i)=>{const p=WP[id],[x,y]=pos[i],a=Math.atan2(-y,-x),mx=x+Math.cos(a)*300,my=y+Math.sin(a)*300;
    const w={i,...p,race:p.name,team:teams[i],ai:demo?true:i!==0,pers:(demo||i)?pk[(i*7+Math.floor(R()*4))%4]:null,alive:true,planet:{x,y,r:130},ms:{x:mx,y:my,tx:mx,ty:my,hp:MS.hp,max:MS.hp,cd:1,rot:R()*TAU,f:a,isMS:true,r:MS.r,w:i,hit:0},
      alloy:300,queue:[],deploy:0,built:0,lost:0,kills:0,tier:1,res:null,attacking:false,want:null,
      sq:SQN.map((n,k)=>mkSquad(n,mx+Math.cos(a)*380+Math.cos(a+PI/2)*(k-1)*320,my+Math.sin(a)*380+Math.sin(a+PI/2)*(k-1)*320,a))};
    if(w.ai)w.attackSize=PERS[w.pers].atk;if(SET.cb&&!demo)w.col=CBPAL[G.worlds.length%CBPAL.length];G.worlds.push(w);
    spawn(w,'cruiser',0);spawn(w,'cruiser',0);spawn(w,'fighter',1);spawn(w,'fighter',2)});
  for(const w of G.worlds){planetTex(w.ptype);for(const k of UORD)shipSprite(k,w.race,w.col,skinName(w));msSprites(w.race,w.col,skinName(w))}
  G.mines.forEach(m=>asteroid(m.seed,m.rich>1));nebula(G.sector);starTiles();evInit();
  for(const w of G.worlds)shipSprite(RUNIQ[w.race],w.race,w.col,skinName(w));
  const me=G.worlds[0];G.cam.x=me.ms.x+Math.cos(me.ms.f)*350;G.cam.y=me.ms.y+Math.sin(me.ms.f)*350}
const skinName=w=>w.i===0&&!(G&&G.demo)?SET.skin:'Aegis';
function startMatch(mode){$('load').hidden=false;show('game');setTimeout(async()=>{D3=false;buildMatch(mode,0);D3wait=true;const g3=G;try{await v3Prep(g3,k=>{$('load').textContent=`Building fleets ${Math.round(k*100)}%`})}finally{D3wait=false}if(G!==g3)return;logShown=-1;layoutHUD();$('bld').classList.remove('open');logE(`Battle begins: ${G.worlds.map(w=>w.name).join(', ')}.`,'#8fd3ff',true);note(mode==='ffa'?`All Worlds at War: ${G.worlds.length} worlds. Last mothership standing wins.`:mode==='custom'?`Custom battle: ${G.worlds.length} worlds. Destroy every enemy mothership.`:'Fleet online. Select a squad, then press-drag-release in space to move and face. Press ? for controls.');
  $('ov').hidden=true;$('load').hidden=true;sigC=sigB='';ui(true)},30)}
function startDemo(){const modes=[['1v1',0],['2v2',0],['ffa',3]],[m,n]=modes[Math.floor(R()*3)];D3=false;buildMatch(m,n||1);G.demo=true;const g3=G;setTimeout(()=>v3Prep(g3),400);
  for(let i=0;i<30*140;i++)update(1/30);G.tr=[];G.pt=G.pt.filter(p=>p.k==='m').slice(-200);G.cam.z=.62;pickFocus(true)}
function spawn(w,type,sq){const u=U[type],a=R()*TAU,m=w.ms,x=m.x+Math.cos(a)*95,y=m.y+Math.sin(a)*95;
  const s={id:nid++,w:w.i,type,sq,x,y,h:a,hp:u.hp,cd:R(),st:R()*.2,tgt:null,slot:{x,y},fh:a,hit:0,moving:false,smk:0,rank:0,kp:0};G.ships.push(s);if(type!=='drone'){w.built++;if(G.view&&inView(x,y,60))fxFlash(x,y,u.len*1.2,rgb(w.col),.25)}return s}
function note(t){if(G.demo)return;G.msg=t;G.msgT=0}
function logE(t,col,mine){if(!G||G.demo)return;G.log=G.log||[];G.log.push({t:G.t,m:t,c:col||'#c9d6e3',me:!!mine});if(G.log.length>200)G.log.shift();G.logNew=(G.logNew||0)+1}
function pingAlert(x,y){if(G.demo)return;G.alerts=(G.alerts||[]).filter(a=>G.t-a.t<6);G.alerts.push({x,y,t:G.t});G.lastAlert={x,y}}
function callout(t){if(G.demo)return;const el=$('callout');el.textContent=t;el.classList.remove('show');void el.offsetWidth;el.classList.add('show');sfx('callout')}
const foe=(a,b)=>G.worlds[a].team!==G.worlds[b].team;
const colOf=m=>m.colony&&m.colony.hp>0?m.colony:null,colDone=m=>{const c=colOf(m);return c&&c.bt>=COL.time};
const supMax=()=>Math.min(SUPMAX,Math.floor(SUPTOTAL/Math.max(1,G.worlds.length)/10)*10);
const supCap=w=>{let n=SUPBASE+SUPTIER*(w.tier-1);for(const m of G.mines)if(m.owner===w.i){n+=SUPMINE*m.rich;if(colDone(m))n+=m.rich>1?AURUMCOL:COL.sup}return Math.min(supMax(),n)};
const bays=w=>1+w.tier+(G.mines.some(m=>m.owner===w.i&&m.rich>1&&colDone(m))?1:0);
const homeRate=()=>HOME-(HOME-HOMEMIN)*sat(G.t/DEPLETE)+(HOMELATE-HOMEMIN)*sat((G.t-LATEAT)/60);
const mineYield=m=>m.res>0?MINE*m.rich+(colDone(m)?COL.yield*m.rich:0):0;
function incomeOf(w){let n=homeRate();for(const m of G.mines)if(m.owner===w.i)n+=mineYield(m);return n}
function calm(x,y,wi){let e=0;query(x,y,CALM,s=>{if(foe(s.w,wi)&&hyp(s.x-x,s.y-y)<CALM)e++});return e===0}
const colCost=m=>COL.cost*(m.rich>1?2:1);
function colonise(w,m){if(m.owner!==w.i||colOf(m)||w.alloy<colCost(m))return false;w.alloy-=colCost(m);const mh=COL.hp*(m.rich>1?2:1);m.colony={isMS:true,isCol:true,x:m.x,y:m.y,r:m.r+14,hp:mh*.35,max:mh,w:w.i,bt:0,cd:1,hit:0,lastHitT:-99,mine:m};return true}
const supUsed=w=>{let n=0;for(const s of G.ships)if(s.w===w.i)n+=U[s.type].sup;for(const q of w.queue)n+=U[q.type].sup;return n};
const unlocked=(w,k)=>U[k].t<=w.tier;
const inView=(x,y,r=0)=>x+r>G.view.x0&&x-r<G.view.x1&&y+r>G.view.y0&&y-r<G.view.y1;

/* ================= FORMATIONS ================= */
const isLine=s=>s.type==='cruiser'||s.type==='flag';
const lineCount=(w,k)=>G.ships.filter(s=>s.w===w.i&&s.sq===k&&isLine(s)).length;
function slotCalc(q,m,f){const out=[];if(!m.length)return out;const t=f+PI/2,fx=Math.cos(f),fy=Math.sin(f),tx=Math.cos(t),ty=Math.sin(t);
  const P=(lat,dep)=>({x:q.x+tx*lat+fx*dep,y:q.y+ty*lat+fy*dep}),J=i=>Math.ceil(i/2)*(i%2?1:-1),lat=o=>(o.x-q.x)*tx+(o.y-q.y)*ty,ang=o=>adiff(f+PI,Math.atan2(o.y-q.y,o.x-q.x));
  const put=(s,p,h)=>out.push([s,p,h]);
  const pair=(list,slots,key)=>{const sl=slots.slice().sort((a,b)=>key(a.p)-key(b.p)),sh=list.slice().sort((a,b)=>key(a)-key(b));sh.forEach((s,i)=>{if(sl[i])put(s,sl[i].p,sl[i].h)})};
  const fls=m.filter(s=>s.type==='flag'),fl=fls[0],cr=m.filter(s=>s.type==='cruiser').concat(fls.slice(1)),fk=m.filter(s=>s.type==='flak'),wg=m.filter(s=>s.type==='fighter'||s.type==='drone'),bm=m.filter(s=>s.type==='bomber'||U[s.type].uniq),k=cr.length+(fl?1:0);
  if(q.form==='testudo'&&m.length>=FORMS.testudo.min){const all=m.slice(),n=all.length,cols=Math.ceil(Math.sqrt(n)),rows=Math.ceil(n/cols),sp=Math.max(52,Math.max(...all.map(s=>U[s.type].len))*.95),sl=[];
    for(let r=0;r<rows;r++)for(let c2=0;c2<cols&&sl.length<n;c2++)sl.push({p:P((c2-(cols-1)/2)*sp,((rows-1)/2-r)*sp),h:f});
    const byL=(a,b)=>lat(a)-lat(b);const pri=s=>s.type==='flag'?0:s.type==='cruiser'?1:s.type==='flak'?2:s.type==='bomber'?3:4;all.sort((a,b)=>pri(a)-pri(b));
    for(let r=0;r<rows;r++){const rowS=sl.slice(r*cols,r*cols+cols),rowM=all.slice(r*cols,r*cols+cols);rowM.forEach((s2,ci)=>{s2.inner=r>0&&r<rows-1&&ci>0&&ci<rowM.length-1});pair(rowM,rowS,lat)}return out}
  const row=(list,dep,h,gap0)=>{const L=list.map(s=>U[s.type].len),pos=[0];for(let i=1;i<L.length;i++)pos.push(pos[i-1]+(L[i-1]+L[i])/2+gap0);const mid=pos.length?pos[pos.length-1]/2:0;list.forEach((s,i)=>put(s,P(pos[i]-mid,dep),h));return mid};
  const form=((q.form==='square'||q.form==='pincer')&&k<4)||q.form==='testudo'?'line':q.form;let mj=0;
  if(form==='line'){const fr=cr.slice().sort((a,b)=>lat(a)-lat(b));if(fl)fr.splice(Math.floor(fr.length/2),0,fl);const h=row(fr,0,t,44);row(fk.slice().sort((a,b)=>lat(a)-lat(b)),-85,t,50);
    pair(wg,wg.map((_,i)=>{const sd=i%2?1:-1,j=i>>1;return{p:P(sd*(h+95+j*34),-30-j*24),h:f}}),lat)}
  else if(form==='spear'){const sl=[];for(let i=0;i<k;i++){const j=J(i);mj=Math.max(mj,Math.abs(j));sl.push({p:P(j*66,-Math.abs(j)*62),h:f})}if(fl){put(fl,sl[0].p,f);pair(cr,sl.slice(1),lat)}else pair(cr,sl,lat);
    pair(fk,fk.map((_,i)=>{const j=J(i);return{p:P(j*60,-(mj+1)*62-Math.abs(j)*20),h:f}}),lat);pair(wg,wg.map((_,i)=>{const sd=i%2?1:-1,j=i>>1;return{p:P(sd*(26+j*24),-(mj+2)*62-j*22),h:f}}),lat)}
  else if(form==='pincer'){const sl=[];for(let i=0;i<k;i++){const j=J(i);sl.push({p:P(j*78,Math.abs(j)*62),h:t})}if(fl){put(fl,sl[0].p,t);pair(cr,sl.slice(1),lat)}else pair(cr,sl,lat);
    pair(fk,fk.map((_,i)=>({p:P(J(i)*60,-70),h:t})),lat);pair(wg,wg.map((_,i)=>{const sd=i%2?1:-1,j=i>>1;return{p:P(sd*(26+j*28),-120-j*22),h:f}}),lat)}
  else{const side=Math.max(180,Math.ceil(k/4)*95),h=side/2,sl=[];for(let i=0;i<k;i++){const p=i/k*4,e=Math.floor(p),u=p-e;sl.push({p:P([-h+u*side,h,h-u*side,-h][e],[h,h-u*side,-h,-h+u*side][e]),h:[t,f+PI,t+PI,f][e]})}
    if(fl){const fi=1%sl.length;put(fl,sl[fi].p,sl[fi].h);sl.splice(fi,1)}pair(cr,sl,ang);
    pair(fk,fk.map((_,i)=>{const a=f+i/Math.max(fk.length,1)*TAU;return{p:{x:q.x+Math.cos(a)*h*.35,y:q.y+Math.sin(a)*h*.35},h:a+PI/2}}),ang);
    pair(wg,wg.map((_,i)=>{const a=f+.4+i/Math.max(wg.length,1)*TAU;return{p:{x:q.x+Math.cos(a)*h*.6,y:q.y+Math.sin(a)*h*.6},h:a}}),ang)}
  if(bm.length){const sq=form==='square',d0=sq?0:form==='spear'?-(mj+1)*62-40:form==='pincer'?-150:-160;pair(bm,bm.map((_,i)=>({p:P((i-(bm.length-1)/2)*46,d0),h:f})),lat)}
  return out}
function setFormation(w,k,f,quiet){const q=w.sq[k];if(!q||q.form===f||q.brokenT>0)return false;if(f==='testudo'){if(G.ships.filter(s=>s.w===w.i&&s.sq===k).length<FORMS.testudo.min){if(!quiet)note(`Testudo needs at least ${FORMS.testudo.min} ships in the squad.`);return false}}
  else if(FORMS[f].min>1&&lineCount(w,k)<FORMS[f].min){if(!quiet)note(`${FORMS[f].n} needs at least ${FORMS[f].min} line ships (cruisers or flagship).`);return false}
  q.form=f;q.reformT=REFORM;q.formCd=8;if((f==='square'||f==='testudo')&&q.charge>.5)q.charge=.5;return true}
/* ================= SPATIAL GRID ================= */
const CELL=300,GRID=new Map();
function buildGrid(){GRID.clear();for(const s of G.ships){const k=(Math.floor(s.x/CELL)+2048)*4096+Math.floor(s.y/CELL)+2048;let a=GRID.get(k);if(!a)GRID.set(k,a=[]);a.push(s)}}
function query(x,y,r,fn){const x0=Math.floor((x-r)/CELL)+2048,x1=Math.floor((x+r)/CELL)+2048,y0=Math.floor((y-r)/CELL)+2048,y1=Math.floor((y+r)/CELL)+2048;
  for(let cx=x0;cx<=x1;cx++)for(let cy=y0;cy<=y1;cy++){const a=GRID.get(cx*4096+cy);if(a)for(const s of a)fn(s)}}

/* ================= EFFECTS ================= */
const room=()=>G.pt.length<Q().pcap*(typeof perfK==='number'?perfK:1);
function P(o){if(room())G.pt.push(o)}
function tracer(x1,y1,x2,y2,col,w,life,kind){if(G.tr.length<900)G.tr.push({x1,y1,x2,y2,col,w,life,t:0,k:kind||0})}
function spark(x,y,col,n){if(!inView(x,y,80))return;for(let i=0;i<n;i++){const a=R()*TAU,v=60+R()*220;P({k:'s',x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:1.2,life:.18+R()*.25,t:0,col})}}
function fxFlash(x,y,r,col,life=.18){P({k:'fl',x,y,vx:0,vy:0,r,life,t:0,col})}
function smoke(x,y,r,life,vx=0,vy=0,dark=.5){P({k:'m',x,y,vx:vx+(R()-.5)*14,vy:vy+(R()-.5)*14,r,gr:r*1.6,life,t:0,col:dark})}
function explosion(x,y,L,col,big){if(!inView(x,y,L*4)){return}const n=big?2:1;G.shake=Math.max(G.shake,big?14:L>40?6:2);if(D3){V3.blast(x,y,L*(big?.55:.42),col,big||L>=50);return}
  fxFlash(x,y,L*2.6*n,'255,236,200',.22*n);fxFlash(x,y,L*1.6*n,col,.35*n);if(L>=30&&Q().glow){P({k:'lf',x,y,vx:0,vy:0,r:L*(big?2.2:1.2),life:big?.7:.4,t:0,col:'255,230,200'});P({k:'rg',x,y,vx:0,vy:0,r:L*.5,gr:L*(big?7:4.5),life:big?.9:.5,t:0,col:'255,240,220'})}P({k:'rg',x,y,vx:0,vy:0,r:L*.3,gr:L*3.4*n,life:.55*n,t:0,col});
  for(let i=0;i<8+L/3;i++){const a=R()*TAU,v=20+R()*110*n;P({k:'f',x:x+(R()-.5)*L*.3,y:y+(R()-.5)*L*.3,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:L*(.12+R()*.18),gr:L*.5,life:.45+R()*.7,t:0,col})}
  for(let i=0;i<4+L/6;i++)smoke(x+(R()-.5)*L*.4,y+(R()-.5)*L*.4,L*(.18+R()*.2),1.6+R()*1.6,(R()-.5)*40,(R()-.5)*40,.55);
  for(let i=0;i<3+L/7;i++){const a=R()*TAU,v=60+R()*200;P({k:'d',x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:1.2+R()*L*.07,life:1.4+R()*1.8,t:0,rot:R()*TAU,vr:(R()-.5)*10,col})}
  for(let i=0;i<10+L/4;i++){const a=R()*TAU,v=120+R()*340;P({k:'s',x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:1.4,life:.25+R()*.4,t:0,col:'255,220,170'})}}
function boom(x,y,L,col){explosion(x,y,L,col,L>120)}

/* ================= SIMULATION ================= */
const alive=t=>t&&t.hp>0&&(!t.isMS||G.worlds[t.w].alive);
const sqOf=s=>G.worlds[s.w].sq[s.sq];
function inArc(s,u,t){if(u.arc==='all')return true;const df=adiff(s.h,Math.atan2(t.y-s.y,t.x-s.x));return u.arc==='side'?Math.abs(Math.sin(df))>.42:Math.cos(df)>.7}
const gap=(s,t)=>hyp(t.x-s.x,t.y-s.y)-(t.isMS?t.r:0);
function msAbility(w,k){const m=w.ms;if(!w.alive)return false;
  if(k==='shield'){if(m.shieldT>0||m.shieldCd>0)return false;m.shieldT=MS.shT;m.shieldCd=MS.shT+MS.shCd;if(inView(m.x,m.y,MS.shR))sfx('shield',m.x,m.y);logE(`${w.name} raised its fleet shield.`,w.col,!foe(w.i,0));return true}
  if(k==='cloak'){if(m.cloakT>0||m.cloakCd>0)return false;m.cloakT=MS.clT;m.cloakCd=MS.clT+MS.clCd;m.cloakT=MS.clT;let n=0;query(m.x,m.y,MS.clR,s=>{if(s.w===w.i&&hyp(s.x-m.x,s.y-m.y)<MS.clR){s.cloakT=MS.clT;n++}});
    if(inView(m.x,m.y,MS.clR)&&!foe(w.i,0))sfx('cloak',m.x,m.y);if(!foe(w.i,0))logE(`${w.name} cloaked its mothership and ${n} ships.`,w.col,true);return true}return false}
function uncloakAll(w){for(const s of G.ships)if(s.w===w.i&&s.cloakT>0)s.cloakT=0}
/* v1.8 home guard: ships defending near their own home planet take less damage */
function homeGuard(t){const p=G.worlds[t.w].planet;return hyp(t.x-p.x,t.y-p.y)<HG.r}
function shielded(t){const o=G.worlds[t.w];if(!o||!(o.ms.shieldT>0)||flareOn())return false;return t===o.ms||hyp(t.x-o.ms.x,t.y-o.ms.y)<MS.shR}
const cloaked=e=>e&&e.cloakT>0&&!(e.revU>G.t);
let SHOOTER=null;
/* ================= v1.4 GALACTIC EVENTS ================= */
const EVC={Calm:{comet:[150,200],flare:[360,480]},Chaos:{comet:[60,90],flare:[180,240]}};
function evInit(){G.ev=null;if(SET.events==='Off'||G.demo&&SET.events==='Off')return;const C=EVC[SET.events]||EVC.Calm;G.ev={cfg:C,bh:bhPair(),bhT:180,bhWarn:null,flareAt:rr(C.flare),flareOn:0,flareWarn:0,cometAt:rr(C.comet)*(G.demo?.4:1),comets:[]}}
const rr=([a,b])=>a+R()*(b-a);
function bhPair(){const B=G.B,ok=p=>G.worlds.every(w=>hyp(w.planet.x-p.x,w.planet.y-p.y)>1500&&hyp(w.ms.x-p.x,w.ms.y-p.y)>1300)&&G.mines.every(m=>hyp(m.x-p.x,m.y-p.y)>m.ring+120);
  for(let n=0;n<200;n++){const a=R()*TAU,r=B*(.35+R()*.5),p={x:Math.cos(a)*r,y:Math.sin(a)*r},q={x:-p.x+(R()-.5)*B*.4,y:-p.y+(R()-.5)*B*.4};if(ok(p)&&ok(q)&&hyp(p.x-q.x,p.y-q.y)>B*.9)return[p,q]}
  return[{x:-B*.7,y:B*.7},{x:B*.7,y:-B*.7}]}
function evUpd(dt){const E=G.ev;if(!E)return;
  // black holes
  E.bhT-=dt;if(E.bhT<=20&&!E.bhWarn){E.bhWarn=bhPair();logE('Gravitational shift: the black holes will move in 20 s.','#b58cff',true)}if(E.bhT<=0){E.bh=E.bhWarn;E.bhWarn=null;E.bhT=180;logE('The black holes have shifted.','#b58cff',true)}
  for(const s of G.ships){if(s.bhCd>0){s.bhCd-=dt;continue}for(let i=0;i<2;i++){const h=E.bh[i],o=E.bh[1-i];if(hyp(s.x-h.x,s.y-h.y)<95){const a=R()*TAU,r=60+R()*90;if(inView(s.x,s.y,80))fxFlash(s.x,s.y,40,'180,140,255',.25);s.x=o.x+Math.cos(a)*r;s.y=o.y+Math.sin(a)*r;s.slot={x:s.x,y:s.y};s.bhCd=20;s.slowT=3;s.tgt=null;G.tele=(G.tele||0)+1;
      if(inView(s.x,s.y,80))fxFlash(s.x,s.y,50,'200,170,255',.3);const q=G.worlds[s.w].sq[s.sq];if(q&&hyp(q.x-h.x,q.y-h.y)<260){q.x=o.x+(q.x-h.x);q.y=o.y+(q.y-h.y)}break}}}
  // solar flare
  if(E.flareOn>0){E.flareOn-=dt;if(E.flareOn<=0){logE('The solar flare has passed; shields are back online.','#ffb347',true);E.flareAt=rr(E.cfg.flare)}}
  else{E.flareAt-=dt;if(E.flareAt<=15&&!E.flareWarn){E.flareWarn=1;logE('Solar flare in 15 s: all shields and bracing will fail for 20 s.','#ffb347',true);if(!G.demo){sfx('alert');callout('SOLAR FLARE INCOMING')}}
    if(E.flareAt<=0){E.flareOn=20;E.flareWarn=0;for(const w of G.worlds){w.ms.shieldT=0;for(const q of w.sq)q.braceT=0}if(!G.demo)G.shake=Math.max(G.shake,5)}}
  // comets
  E.cometAt-=dt;if(E.cometAt<=0){E.cometAt=rr(E.cfg.comet);const B=G.B*1.15,a=R()*TAU,off=(R()-.5)*G.B*1.2,dx=Math.cos(a),dy=Math.sin(a),nx=-dy,ny=dx;
    E.cometsN=(E.cometsN||0)+1;E.comets.push({x0:-dx*B+nx*off,y0:-dy*B+ny*off,x1:dx*B+nx*off,y1:dy*B+ny*off,warn:5,p:0,hitMS:new Set()});logE('Comet storm: a comet will cross the battlefield in 5 s. Get clear of the red line.','#ff6a4a',true);if(!G.demo){sfx('alert');callout('COMET STORM')}}
  E.comets=E.comets.filter(C=>{if(C.warn>0){C.warn-=dt;return true}const L=hyp(C.x1-C.x0,C.y1-C.y0),p0=C.p;C.p=Math.min(1,C.p+2600*dt/L);
    const hx=C.x0+(C.x1-C.x0)*C.p,hy=C.y0+(C.y1-C.y0)*C.p,mx=C.x0+(C.x1-C.x0)*(p0+C.p)/2,my=C.y0+(C.y1-C.y0)*(p0+C.p)/2,seg=L*(C.p-p0)/2+50;
    query(mx,my,seg,e=>{if(e.hp<=0)return;const d=segDist(e.x,e.y,C.x0+(C.x1-C.x0)*p0,C.y0+(C.y1-C.y0)*p0,hx,hy);if(d<45+U[e.type].len*.3){e.hp=0;e.by=null;e.byS=null;if(inView(e.x,e.y,60))spark(e.x,e.y,'255,200,150',8)}});
    for(const o of[...G.worlds.filter(w=>w.alive).map(w=>w.ms),...G.mines.map(m=>colOf(m)).filter(Boolean)])if(!C.hitMS.has(o)&&segDist(o.x,o.y,C.x0+(C.x1-C.x0)*p0,C.y0+(C.y1-C.y0)*p0,hx,hy)<o.r+40){C.hitMS.add(o);o.hp-=600;o.hit=.5;o.lastHitT=G.t;explosion(o.x,o.y,80,'255,170,110',true);sfx('bigboom',o.x,o.y)}
    if(inView(hx,hy,200)){G.shake=Math.max(G.shake,4);if(R()<.5)sfx('boom',hx,hy)}return C.p<1})}
function segDist(px,py,ax,ay,bx,by){const dx=bx-ax,dy=by-ay,l=dx*dx+dy*dy||1;let t=((px-ax)*dx+(py-ay)*dy)/l;t=Math.max(0,Math.min(1,t));return hyp(px-ax-dx*t,py-ay-dy*t)}
const flareOn=()=>G.ev&&G.ev.flareOn>0;
function ust(s){const w=G.worlds[s.w],k=s.type,b=U[k];if(k==='drone')return b;let f=1;if(w.tier>=3&&!b.uniq&&k!=='bomber')f*=1.15;if(b.t===1&&rc(w,'r1'))f*=1.1;if(b.t===2&&rc(w,'r2'))f*=1.1;const st=w.race==='Terra'&&!s.moving;if(st)f*=1.1;const ts=s.stormT>0;if(ts)f*=.85;if(f===1)return b;const c=w.stc||(w.stc={}),kk=k+(st?'#s':'')+(ts?'#t':'');return c[kk]||(c[kk]={...b,range:b.range*f})}
function rankUp(k){const w=G.worlds[k.w];if(k.rank>=3&&!k.call)k.call=CALLS[(k.id*7+w.i*3)%CALLS.length];
  if(inView(k.x,k.y,80)){P({k:'rg',x:k.x,y:k.y,vx:0,vy:0,r:8,gr:60,life:.6,t:0,col:'255,214,110'})}
  if(k.rank===5)logE(`${w.name}'s ${uName(w,k.type)} "${k.call}" became an Ace.`,w.col,!foe(w.i,0));else if(k.w===0&&k.rank>=3)logE(`Your ${uName(w,k.type)} "${k.call}" reached rank ${k.rank}.`,w.col,true)}
function nearFoe(s,r){let best=null,bd=r;query(s.x,s.y,r,e=>{if(e.hp>0&&foe(e.w,s.w)&&!cloaked(e)){const d=hyp(e.x-s.x,e.y-s.y);if(d<bd){bd=d;best=e}}});return best}
function zone(k,x,y,r,life,wi){(G.zones=G.zones||[]).push({k,x,y,r,life,t:0,w:wi})}
function flagUpd(s,w,dt){s.ftk=(s.ftk||0)-dt;if(s.ftk>0)return;s.ftk=.25;const mx=U.flag.hp;
  if(s.hp<mx)s.hp=Math.min(mx,s.hp+(G.t-(s.lhT||-99)>4?FLAG.self:FLAG.selfC)*.25);let n=0;
  query(s.x,s.y,FLAG.r,e=>{if(e!==s&&e.w===s.w&&e.hp>0&&e.hp<U[e.type].hp&&hyp(e.x-s.x,e.y-s.y)<FLAG.r){e.hp=Math.min(U[e.type].hp,e.hp+FLAG.heal*.25);n++;if(R()<.25&&inView(e.x,e.y,40))P({k:'s',x:e.x+(R()-.5)*14,y:e.y+(R()-.5)*14,vx:0,vy:-30,r:1.4,life:.5,t:0,col:'79,209,139'})}});s.healing=n>0}
function uniqUpd(s,u,w,q,t,dt){s.abCd=(s.abCd==null?3+R()*4:s.abCd)-dt;const k=s.type;
  if(k==='bulwark'){s.tk=(s.tk||0)-dt;if(s.tk<=0){s.tk=.25;query(s.x,s.y,360,e=>{if(e.w===s.w&&hyp(e.x-s.x,e.y-s.y)<360){e.bwT=.4;if(e!==s&&e.hp<U[e.type].hp&&G.t-(e.bwH||-9)>=.24){e.bwH=G.t;e.hp=Math.min(U[e.type].hp,e.hp+UT.bulHeal*.25)}}})}return}
  if(k==='magma'){if(s.moving){s.lavaD=(s.lavaD||0)+u.spd*dt;if(s.lavaD>34){s.lavaD=0;zone('lava',s.x-Math.cos(s.h)*u.len*.45,s.y-Math.sin(s.h)*u.len*.45,30,20,s.w)}}return}
  if(s.abCd>0)return;
  if(k==='spore'){const e=nearFoe(s,900);if(e){const a=Math.atan2(e.y-s.y,e.x-s.x),x0=s.x+Math.cos(a)*u.len*.6,y0=s.y+Math.sin(a)*u.len*.6,x1=x0+Math.cos(a)*1600,y1=y0+Math.sin(a)*1600;(G.zones=G.zones||[]).push({k:'gasl',x0,y0,x1,y1,wd:80,x:(x0+x1)/2,y:(y0+y1)/2,r:880,life:10,t:0,w:s.w,a});s.abCd=UT.sporeCd;if(inView(x0,y0,400))sfx('missile',x0,y0)}}
  else if(k==='tempest'){const e=nearFoe(s,700);if(e){zone('storm',e.x,e.y,550,8,s.w);s.abCd=UT.stormCd;if(inView(e.x,e.y,300))sfx('wave',e.x,e.y)}}
  else if(k==='dynamo'){const e=nearFoe(s,1000);if(e){let n=0;query(s.x,s.y,600,a=>{if(a.w===s.w&&hyp(a.x-s.x,a.y-s.y)<600){a.boostT=10;n++}});s.abCd=UT.surgeCd;if(inView(s.x,s.y,600)){P({k:'rg',x:s.x,y:s.y,vx:0,vy:0,r:20,gr:600,life:.6,t:0,col:'255,214,140'});sfx('ability',s.x,s.y)}}}
  else if(k==='glacier'){const e=nearFoe(s,700);if(e){const a=Math.atan2(e.y-s.y,e.x-s.x),cx=s.x+Math.cos(a)*260,cy=s.y+Math.sin(a)*260,px=-Math.sin(a),py=Math.cos(a);G.walls=G.walls||[];
      G.walls.push({by:s.id,w:s.w,t:0,life:UT.wallLife,hp:900,cd:1,a,c:[-1,0,1].map(i=>({x:cx+px*i*80,y:cy+py*i*80,r:44}))});s.abCd=UT.wallCd;if(inView(cx,cy,200))sfx('shield',cx,cy)}}
  else if(k==='dronem'){const e=nearFoe(s,700);if(e){for(let i=0;i<UT.drones;i++){const d=spawn(w,'drone',s.sq);const a=R()*TAU;d.x=s.x+Math.cos(a)*30;d.y=s.y+Math.sin(a)*30;d.life=30;d.h=a}s.abCd=UT.droneCd;if(inView(s.x,s.y,200))sfx('missile',s.x,s.y)}}}
function hurt(t,base,aw,atype,aq,volley,ax,ay){const sh=SHOOTER;let d=base*MULT[atype][t.isMS?'ms':t.type]*resAtk(aw,atype)*(G.worlds[aw]?RB[G.worlds[aw].race].atk:1);if(sh){d*=1+.2*(sh.rank||0);if(sh.stormT>0)d*=.55;if(sh.bwT>0)d*=1.12}if(aq&&aq.form==='testudo'&&aq.act)d*=.6;if(shielded(t)){d*=.5;t.shHit=.25}
  if(aq){if(aq.act){if(aq.form==='spear'&&aq.fightT<5)d*=1.3;if(aq.form==='pincer'){const a=Math.atan2(t.y-aq.y,t.x-aq.x);if(Math.abs(adiff(aq.f,a))<.85&&hyp(t.x-aq.x,t.y-aq.y)<620)d*=1.4}}
    if(aq.reformT>0)d*=.85;if(aq.morale<30)d*=.7;if(aq.flag)d*=1.35}
  if(t.isMS){if(G.t>ESC&&!t.isCol)d*=1.5;t.hp-=d;t.hit=.35;t.by=aw;t.lastHitT=G.t;return d}
  const tr=G.worlds[t.w].race,ar=G.worlds[aw]&&G.worlds[aw].race;d*=RB[tr].def;if(homeGuard(t))d*=HG.dr;if(atype==='flak'&&t.type==='drone')d/=3;if(atype==='drone')d*=1.25;else if(atype==='flak'&&tr==='Arida'&&t.type==='fighter')d/=2;if(sh&&!sh.moving&&!sh.isMS&&G.worlds[sh.w].race==='Terra')d*=1.15;d*=resDef(t.w);if(t.frozT>0)d*=1.25;if(t.type==='bulwark')d*=.5;if(t.type==='flag'){d*=FLAG.dr;t.lhT=G.t}if(t.bwT>0)d*=.9;
  const tq=sqOf(t);if(tq.act&&ax!=null){const off=Math.abs(adiff(tq.f,Math.atan2(ay-t.y,ax-t.x)));
    if(tq.form==='line'&&off>1.05)d*=1.3;else if(tq.form==='spear'&&off<.8&&aq&&aq.form==='line'&&aq.act)d*=1.3;else if(tq.form==='pincer'&&off<.8)d*=1.12;
    if(tq.form==='square'&&atype==='fighter')d*=.5;if(tq.form==='testudo')d*=.8}
  else if(tq.form==='testudo'&&tq.act)d*=.8
  if(tq.braceT>0&&!flareOn()){d*=.5;t.shield=.3}
  if(t.acid>0&&t.acidSt)d*=1+.06*t.acidSt;if(t.zdefT>0)d*=t.zdefV||.85;
  if(tr==='Electrum'&&t.cap>0){const ab=Math.min(t.cap,d);t.cap-=ab;d-=ab;t.capHit=.3}t.capT=0;
  t.hp-=d;hitSparks(t,d);t.hit=.18;t.by=aw;t.byS=sh;tq.morale-=d*.06+(volley?5:0);tq.noHit=0;tq.lastBy=aw;
  if(ar==='Acidus'){t.acidSt=t.acid>0?Math.min(3,(t.acidSt||0)+(R()<.35?1:0)):1;t.acid=4;t.acidBy=aw}if(ar==='Gelida')t.slowT=2;if(tr==='Gemma'&&sh&&sh.hp>0&&foe(sh.w,t.w)){sh.hp-=d*.18;sh.by=t.w}
  if(sh&&!SPL&&!t.isMS){if(sh.type==='bulwark')bulSplash(t,sh,d);else if(sh.type==='dynamo')dynChain(t,sh,d)}return d}
function update(dt){if(!G||G.paused||G.over)return;G.t+=dt;buildGrid();G.combat=Math.max(0,G.combat-dt);G.shake=Math.max(0,G.shake-dt*30);
  const groups={};for(const s of G.ships)(groups[s.w*16+s.sq]=groups[s.w*16+s.sq]||[]).push(s);
  const msList=G.worlds.filter(w=>w.alive).map(w=>w.ms);for(const mn of G.mines){const c=colOf(mn);if(c&&G.worlds[c.w].alive)msList.push(c)}
  if(G.t>ESC&&!G.escNoted){G.escNoted=true;callout('SUDDEN DEATH');note('Sudden death: motherships now take 50% more damage.')}
  for(const w of G.worlds){if(!w.alive)continue;
    w.rate=incomeOf(w)*(w.ai&&!G.demo?G.diff.inc:1);w.alloy+=w.rate*dt;
    for(const m of G.mines)if(m.owner===w.i&&m.res>0){m.res-=mineYield(m)*dt;if(m.res<=0){m.res=0;logE(`${m.name} is mined out.`,'#8a97a8',m.owner===0);if(m.owner===0){note(`${m.name} is depleted: no more alloy, but it still gives supply.`);sfx('alert')}}else if(m.res<m.res0*.2&&!m.lowW&&m.owner===0){m.lowW=1;note(`${m.name} is running low: ${Math.round(m.res)} alloy left.`)}}
    if(w.res){w.res.t+=dt;if(w.res.t>=TIERS[w.res.tier].time){w.tier=w.res.tier;logE(`${w.name} reached Tier ${w.tier}.`,w.col,!foe(w.i,0));w.res=null;if(w.tier===4)ascend(w);else if(!w.ai){callout(`TIER ${w.tier} ONLINE`);sfx('tier');note(w.tier===2?`Tier 2: Flak Frigate and Cannon Bomber unlocked. +${SUPTIER} supply.`:`Tier 3: Flagship and your unique unit unlocked, +15% range. +${SUPTIER} supply.`)}}}
    if(w.lab)labUpd(w,dt);
    {const nb=bays(w),ps=w.race==='Arida'?2:1;for(let i=0;i<Math.min(nb,w.queue.length);i++)w.queue[i].t+=dt*ps;for(let i=Math.min(nb,w.queue.length)-1;i>=0;i--){const q=w.queue[i];if(q.t>=U[q.type].time){w.queue.splice(i,1);spawn(w,q.type,w.sq[q.sq]&&!w.sq[q.sq].dead?q.sq:0);if(!w.ai){sfx('build');note(`${uName(w,q.type)} launched → ${SQN[q.sq]||'Alpha'}`)}}}}
    const m=w.ms;
    w.sq.forEach((sq,k)=>{const ms=groups[w.i*16+k]||[];if(sq.dead)return;if(sq.det&&!ms.length&&G.t-sq.born>1){sq.dead=true;if(w.i===0&&G.sel===k)G.sel=null;return}sq.flag=ms.some(s=>s.type==='flag');
      for(const c of['rally','burn','brace'])sq.cd[c]=Math.max(0,sq.cd[c]-dt);sq.burnT=Math.max(0,sq.burnT-dt);sq.braceT=Math.max(0,sq.braceT-dt);
      if(sq.rallyT>0){sq.rallyT-=dt;for(const s of ms)s.hp=Math.min(U[s.type].hp,s.hp+U[s.type].hp*.25/3*dt)}
      if(sq.hold&&sq.reformT<=0)sq.charge=Math.min(sq.form==='square'||sq.form==='testudo'?.5:1,sq.charge+dt/4);
      if(sq.autoV&&sq.brokenT<=0){sq.avT=(sq.avT||0)-dt;if(sq.avT<=0){sq.avT=.25;autoVolley(w,k,ms)}}
      sq.reformT=Math.max(0,sq.reformT-dt);sq.formCd=Math.max(0,sq.formCd-dt);
      {const ln=sq.form==='testudo'?ms:ms.filter(s=>s.type!=='fighter'&&s.type!=='bomber');let inP=0;for(const s of ln)if(s.slot&&hyp(s.x-s.slot.x,s.y-s.slot.y)<36+U[s.type].len*.4)inP++;sq.coh=ln.length?inP/ln.length:1;
        if((sq.form==='square'||sq.form==='pincer')&&lineCount(w,k)<4)sq.coh=0;if(sq.form==='testudo'&&ms.length<FORMS.testudo.min)sq.coh=0;sq.act=sq.coh>=COH&&sq.reformT<=0}
      sq.noHit+=dt;if(G.t-sq.lastFire<1.2)sq.fightT+=dt;else if(G.t-sq.lastFire>4)sq.fightT=0;
      if(sq.noHit>3)sq.morale=Math.min(100,sq.morale+(4+(hyp(sq.x-m.x,sq.y-m.y)<MS.rep+200?3:0)+(sq.flag?2:0)+(sq.act&&sq.coh>.85?2:0))*dt);
      if(sq.fightT>0&&sq.coh<.5&&ms.length>1)sq.morale-=2*dt;
      if(sq.brokenT>0){sq.brokenT-=dt;sq.x=m.x;sq.y=m.y;if(sq.brokenT<=0){sq.morale=45;if(!w.ai)note(`${sq.n} has regrouped.`)}}
      else if(sq.morale<=0&&ms.length){sq.brokenT=8;sq.hold=false;sq.charge=0;sq.lockF=false;
        if(!w.ai){callout(`${sq.n.toUpperCase()} BROKEN`);sfx('alert')}else if(sq.lastBy===0||(sq.lastBy!=null&&!foe(sq.lastBy,0))){callout('ENEMY LINE BROKEN')}}
      if(!sq.lockF||sq.brokenT>0){let tg=null,bd=1100;query(sq.x,sq.y,1100,e=>{if(foe(e.w,w.i)){const d=hyp(e.x-sq.x,e.y-sq.y);if(d<bd){bd=d;tg=e}}});
        if(!tg)for(const e of msList)if(foe(e.w,w.i)){const d=hyp(e.x-sq.x,e.y-sq.y);if(d<bd||!tg){bd=d;tg=e}}
        if(tg){const des=Math.atan2(tg.y-sq.y,tg.x-sq.x);if(Math.abs(adiff(sq.f,des))>.35)sq.turnT+=dt;else sq.turnT=0;if(sq.turnT>2||sq.brokenT>0)sq.f=turn(sq.f,des,dt*.5)}}
      for(const[s,p,h]of slotCalc(sq,ms,sq.f)){s.slot=p;s.fh=h}});
    if(m.esc!=null&&m.esc>=0){const q=w.sq[m.esc];if(!q||q.dead){m.esc=-1;if(!w.ai)note('Escort squad lost: the mothership holds position.')}else if(q.brokenT<=0){const ex=q.x-Math.cos(q.f)*300,ey=q.y-Math.sin(q.f)*300;if(hyp(ex-m.tx,ey-m.ty)>20){m.tx=ex;m.ty=ey}}}
    const dx=m.tx-m.x,dy=m.ty-m.y,d=hyp(dx,dy);m.moving=d>4;if(m.moving){const st=Math.min(d,MS.spd*dt);m.x+=dx/d*st;m.y+=dy/d*st;m.f=turn(m.f,Math.atan2(dy,dx),dt*.5)}
    m.rot+=dt*.18;m.hit=Math.max(0,m.hit-dt);m.heal=null;const hr=MS.heal*(m.hit>0?.5:1);
    query(m.x,m.y,MS.rep,s=>{if(s.w===w.i&&s.hp<U[s.type].hp&&hyp(s.x-m.x,s.y-m.y)<MS.rep){s.hp=Math.min(U[s.type].hp,s.hp+hr*dt*(s.type==='flag'?2:1));m.heal=s}});
    if(m.swCd>0)m.swCd-=dt;if(m.empT>0)m.empT-=dt;
    if(m.shieldT>0)m.shieldT-=dt;if(m.shieldCd>0)m.shieldCd-=dt;if(m.cloakCd>0)m.cloakCd-=dt;if(m.cloakT>0){m.cloakT-=dt;if(m.cloakT<=0)uncloakAll(w)}
    if(m.cloakT<=0&&!(m.empT>0)){m.ccd=(m.ccd||0)-dt;if(m.ccd<=0){let e=null,bs=-1e9;query(m.x,m.y,MS.cr,s=>{if(foe(s.w,w.i)&&!cloaked(s)){const d=hyp(s.x-m.x,s.y-m.y);if(d<MS.cr){const v=-d+(s.type==='flag'?600:s.type==='cruiser'||s.type==='bomber'?300:0);if(v>bs){bs=v;e=s}}}});
      for(const o of msList)if(foe(o.w,w.i)&&!cloaked(o)&&gap(m,o)<MS.cr){const v=200-gap(m,o);if(v>bs){bs=v;e=o}}
      if(e){m.ccd=MS.crel*(.9+R()*.2);const a=Math.atan2(e.y-m.y,e.x-m.x),bx=m.x+Math.cos(a)*80,by=m.y+Math.sin(a)*80;hurt(e,MS.cdmg,w.i,'cruiser',null,false,m.x,m.y);m.recoil=.3;
        if(inView(bx,by,MS.cr)||inView(e.x,e.y,60)){tracer(bx,by,e.x,e.y,rgb(w.col),4.5,.3,4);tracer(bx,by,e.x,e.y,'255,244,220',1.6,.22,4);fxFlash(bx,by,30,rgb(w.col),.16);explosion(e.x,e.y,14,'255,210,150')}sfx('broad',m.x,m.y)}}}
    if(m.hp<m.max*.5&&R()<dt*3*(1-m.hp/m.max)*2&&inView(m.x,m.y,120)){const a=R()*TAU,r=R()*60;smoke(m.x+Math.cos(a)*r,m.y+Math.sin(a)*r,14,2.5,0,0,.6);if(R()<.4)P({k:'f',x:m.x+Math.cos(a)*r,y:m.y+Math.sin(a)*r,vx:0,vy:0,r:8,gr:14,life:.6,t:0,col:'255,150,60'})}
    if(G.t>900&&m.hp>0&&!G.ending){m.hp-=(6+(G.t-900)/12)*dt;if(!G.decayLog){G.decayLog=1;logE('Reactor strain: from 15 minutes every mothership loses hull, faster and faster, until the war is decided.','#ff9a52',true)}}
    m.calmT=(m.calmT||0)-dt;if(m.calmT<=0){m.calmT=.5;m.calm=calm(m.x,m.y,w.i)}
    m.repairing=m.hp<m.max&&m.hp>0&&G.t<=900&&G.t-(m.lastHitT||-99)>MSREGENDELAY;if(m.repairing){m.hp=Math.min(m.max,m.hp+MSREGEN*dt);if(R()<dt*14&&inView(m.x,m.y,140)){const a=R()*TAU,r=40+R()*60;P({k:'s',x:m.x+Math.cos(a)*r,y:m.y+Math.sin(a)*r,vx:Math.cos(a)*-30,vy:Math.sin(a)*-30,r:1.6,life:.6,t:0,col:'120,255,170'})}}
    m.cd-=dt;if(m.cd<=0&&!(m.cloakT>0)){let e=null,bd=MS.mr;query(m.x,m.y,MS.mr,s=>{if(foe(s.w,w.i)&&!cloaked(s)){const d=hyp(s.x-m.x,s.y-m.y);if(d<bd){bd=d;e=s}}});
      for(const o of msList)if(foe(o.w,w.i)&&!cloaked(o)&&gap(m,o)<bd){e=o;bd=gap(m,o)}
      if(e){m.cd=MS.mrel;const a=Math.atan2(e.y-m.y,e.x-m.x)+(R()-.5)*1.4;G.mis.push({x:m.x+Math.cos(a)*70,y:m.y+Math.sin(a)*70,a,tgt:e,w:w.i,life:3.5,trail:[]});sfx('missile',m.x,m.y);if(inView(m.x,m.y,100))fxFlash(m.x+Math.cos(a)*70,m.y+Math.sin(a)*70,22,rgb(w.col),.15)}}}
  if(G.swq&&G.swq.length)swUpd(dt);flameUpd(dt);
  if(!G.demo&&!G.over){G.histT=(G.histT||0)-dt;if(G.histT<=0){G.histT=10;(G.hist=G.hist||[]).push(G.worlds.map(w=>w.alive?supUsed(w):0))}}
  if(G.zones&&G.zones.length){G.zones=G.zones.filter(z=>{z.t+=dt;if(z.t>=z.life)return false;query(z.x,z.y,z.r,e=>{if(e.hp<=0)return;if(z.k==='gasl'){if(segDist(e.x,e.y,z.x0,z.y0,z.x1,z.y1)>z.wd)return}else if(hyp(e.x-z.x,e.y-z.y)>z.r)return;
      if(!foe(e.w,z.w)){if((z.k==='gas'||z.k==='gasl'||z.k==='lava')&&e.hz!==G.t){e.hz=G.t;e.hp=Math.min(U[e.type].hp,e.hp+U[e.type].hp*.02*dt);e.zdefT=.3;e.zdefV=z.k==='lava'?.85:.9}return}
      if(z.k==='gas'||z.k==='gasl'){e.gasT=.3;if(e.gz!==G.t){e.gz=G.t;e.hp-=UT.sporeDmg*dt;e.by=z.w}}else if(z.k==='storm'){e.stormT=.3;e.slowT=Math.max(e.slowT||0,.3);if(e.sz!==G.t){e.sz=G.t;e.hp-=U[e.type].hp*.03*dt;e.by=z.w}}else if(z.k==='lava'){if(e.lz!==G.t){e.lz=G.t;if(G.t-(e.lavaL||-9)>.6)e.lavaT=0;e.lavaL=G.t;e.lavaT=(e.lavaT||0)+dt;e.hp-=Math.min(UT.lavaMax,UT.lava0*Math.pow(1.6,e.lavaT))*dt;e.by=z.w;e.burn=UT.burn;e.burnBy=z.w}}});return true})}
  if(G.walls&&G.walls.length)G.walls=G.walls.filter(W=>{W.t+=dt;W.cd-=dt;meltWall(W,dt);if(W.cd<=0){const p=W.c[1];let e=null,bd=WSR;query(p.x,p.y,WSR,o=>{if(o.hp>0&&foe(o.w,W.w)&&!cloaked(o)){const d=hyp(o.x-p.x,o.y-p.y);if(d<bd){bd=d;e=o}}});W.cd=e?.35:.5;if(e){hurt(e,UT.sentry,W.w,'cruiser',null,false,p.x,p.y);e.slowT=Math.max(e.slowT||0,1.2);if(inView(p.x,p.y,WSR+40)||inView(e.x,e.y,60))icyShot(p.x,p.y,e.x,e.y)}}
    if(W.t<W.life&&W.hp>0)return true;if(inView(W.c[1].x,W.c[1].y,200))for(const p of W.c)explosion(p.x,p.y,26,'200,230,255');return false});
  evUpd(dt);
  for(const s of G.ships)shipUpd(s,dt,msList);prismReveal(msList);
  G.mis=G.mis.filter(p=>{p.life-=dt;const t=p.tgt;if(alive(t))p.a=turn(p.a,Math.atan2(t.y-p.y,t.x-p.x),dt*4.5);p.x+=Math.cos(p.a)*380*dt;p.y+=Math.sin(p.a)*380*dt;
    p.trail.push(p.x,p.y);if(p.trail.length>20)p.trail.splice(0,2);if(R()<.5&&inView(p.x,p.y))smoke(p.x,p.y,3,.8,0,0,.35);
    if(G.walls){let hitW=null;for(const W of G.walls){if(!foe(W.w,p.w))continue;for(const c2 of W.c)if(hyp(c2.x-p.x,c2.y-p.y)<c2.r){hitW=W;break}}if(hitW){hitW.hp-=MS.mdmg;explosion(p.x,p.y,12,'200,230,255');return false}}
    if(alive(t)&&hyp(t.x-p.x,t.y-p.y)<(t.isMS?t.r:U[t.type].len*.5)+8){hurt(t,MS.mdmg,p.w,'ms',null,false,p.x-Math.cos(p.a)*40,p.y-Math.sin(p.a)*40);explosion(p.x,p.y,16,'255,190,120');sfx('hit',p.x,p.y);return false}return p.life>0});
  for(const mn of G.mines)mineUpd(mn,dt);
  const me=G.worlds[0];
  G.ships=G.ships.filter(s=>{if(s.hp>0)return true;const w=G.worlds[s.w],q=w.sq[s.sq];if(s.type==='drone'){if(!s.expired||inView(s.x,s.y))spark(s.x,s.y,rgb(w.col),4);if(s.expired)return false}
    if(w.race==='Vulcania'&&!s.expired){const dm=U[s.type].hp*.11;query(s.x,s.y,90,e=>{if(e.hp>0&&foe(e.w,s.w)&&hyp(e.x-s.x,e.y-s.y)<90){e.hp-=dm;e.by=s.w}});if(inView(s.x,s.y,100)){P({k:'rg',x:s.x,y:s.y,vx:0,vy:0,r:10,gr:90,life:.4,t:0,col:'255,130,50'});fxFlash(s.x,s.y,50,'255,120,40',.25)}}
    if(s.type==='drone')return false;
    boom(s.x,s.y,U[s.type].len,rgb(w.col));w.lost++;sfx('boom',s.x,s.y);q.morale-=s.type==='flag'?40:10;
    if(s.by!=null&&G.worlds[s.by]){G.worlds[s.by].kills++;G.worlds[s.by].alloy+=U[s.type].cost*BOUNTY*(1+(s.rank||0))}
    {const k=s.byS;if(k&&k.hp>0&&k.w===s.by){k.kp=(k.kp||0)+kpOf(s.type);while((k.rank||0)<5&&k.kp>=RANKS_V[(k.rank||0)+1]){k.rank=(k.rank||0)+1;rankUp(k)}}}
    if(s.type==='flag'&&w.alive){if(s.w===0){callout('FLAGSHIP DOWN');}else if(s.by===0)callout('ENEMY FLAGSHIP DOWN')}
    if(s.w===0)note(`${sqName(w,s.sq)}: ${uName(w,s.type)} lost.`);return false});
  // v1.8: if the last motherships would all fall in the same instant (reactor strain on equal hulls), the larger fleet holds on and wins
  {const lv=G.worlds.filter(w=>w.alive);if(lv.length>1&&lv.every(w=>w.ms.hp<=0)&&lv.some(w=>w.team!==lv[0].team)){const b=lv.reduce((a,w)=>supUsed(w)>supUsed(a)?w:a);b.ms.hp=1}}
  for(const w of G.worlds)if(w.alive&&w.ms.hp<=0){w.alive=false;G.lastDeath={x:w.ms.x,y:w.ms.y};logE(`${w.name} mothership destroyed!${w.ms.by!=null&&G.worlds[w.ms.by]?' ('+G.worlds[w.ms.by].name+')':''}`,w.col,!foe(w.i,0));w.queue=[];w.res=null;const m=w.ms;explosion(m.x,m.y,170,rgb(w.col),true);if(w.race==='Vulcania')query(m.x,m.y,250,e=>{if(e.hp>0&&foe(e.w,w.i)&&hyp(e.x-m.x,e.y-m.y)<250){e.hp-=300;e.by=w.i}});for(let i=0;i<6;i++){const a=R()*TAU,r=R()*80;explosion(m.x+Math.cos(a)*r,m.y+Math.sin(a)*r,60,'255,200,140')}sfx('bigboom',m.x,m.y);G.fxq=(G.fxq||[]);for(let i=1;i<=9;i++){const a=R()*TAU,r=30+R()*110;G.fxq.push({t:G.t+i*.22,x:m.x+Math.cos(a)*r,y:m.y+Math.sin(a)*r,L:40+R()*50,col:rgb(w.col)})}G.fxq.push({t:G.t+2.2,x:m.x,y:m.y,L:200,col:rgb(w.col)});
    for(const s of G.ships)if(s.w===w.i)s.hp=0;for(const mn of G.mines){if(mn.colony&&mn.colony.w===w.i){explosion(mn.x,mn.y,90,rgb(w.col),true);mn.colony=null;mn.blocked=false}if(mn.owner===w.i)mn.owner=null}
    if(w.i!==0){callout(`${w.name.toUpperCase()} ELIMINATED`);note(`${w.name} has been eliminated.`)}}
  if(me.alive&&me.ms.hp<G.lastHp-1&&G.t-G.alertT>10&&!G.demo){G.alertT=G.t;sfx('alert');callout('MOTHERSHIP UNDER ATTACK');pingAlert(me.ms.x,me.ms.y)}G.lastHp=me.ms.hp;
  if(!G.demo)for(const mn of G.mines){const c2=colOf(mn);if(c2&&c2.w===0&&G.t-c2.lastHitT<.1&&G.t-(c2.alertT||-99)>15){c2.alertT=G.t;sfx('alert');note(`Colony on ${mn.name} is under attack. Press L to look.`);pingAlert(mn.x,mn.y)}}
  if(!G.demo&&me.alive){const w0=me;if(w0.queue.length||w0.alloy<150||supUsed(w0)+1>supCap(w0))w0.idleT=0;else{w0.idleT=(w0.idleT||0)+dt;if(w0.idleT>14){w0.idleT=-30;note('Production is idle: you have alloy and supply to spare.');G.idlePulse=G.t}}}
  if(G.fxq&&G.fxq.length){G.fxq=G.fxq.filter(f=>{if(G.t<f.t)return true;explosion(f.x,f.y,f.L,f.col,f.L>120);if(f.L>120)sfx('bigboom',f.x,f.y);else sfx('boom',f.x,f.y);return false})}
  G.tr=G.tr.filter(t=>(t.t+=dt)<t.life);
  G.pt=G.pt.filter(p=>{p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;const dmp=p.k==='m'?.985:p.k==='d'?.995:.95;p.vx*=dmp;p.vy*=dmp;if(p.rot!=null)p.rot+=p.vr*dt;return p.t<p.life});
  if(G.ping&&(G.ping.t+=dt)>.8)G.ping=null;G.msgT+=dt;
  aiT+=dt;if(aiT>.5){aiT=0;for(const w of G.worlds)if(w.ai&&w.alive)aiTick(w)}
  if(G.demo){if(G.worlds.filter(w=>w.alive).length<2||G.t>900)G.restart=true;return}
  if(!G.ending){if(!me.alive)G.ending={win:false,t:G.t,x:me.ms.x,y:me.ms.y};else if(G.worlds.every(w=>!w.alive||w.team===me.team)){const d=G.lastDeath||me.ms;G.ending={win:true,t:G.t,x:d.x,y:d.y}}if(G.ending){G.sel=null;callout(G.ending.win?'VICTORY':'MOTHERSHIP LOST')}}
  if(G.ending&&G.t-G.ending.t>3)end(G.ending.win)}
function findTarget(s,u,q,msList){let best=null,bs=-1e9;const chase=u.chase&&s.hp>u.hp*.35;
  const cx=chase?q.x:s.x,cy=chase?q.y:s.y,R0=chase?u.chase:u.range+40;
  const score=e=>{const d=hyp(e.x-s.x,e.y-s.y);let v=-d;const et=e.isMS?'ms':e.type;
    if(s.type==='fighter')v+=et==='bomber'?500:et==='fighter'?250:0;else if(s.type==='bomber')v+=(et==='cruiser'||et==='flag'||et==='flak')?350:et==='ms'?250:-400;
    else if(s.type==='flak')v+=(et==='fighter'||et==='bomber')?500:0;if(s.aiF)v+=aiFocus(s,e,et);if(!chase&&!u.cannon&&!inArc(s,u,e))v-=2000;return v};
  query(cx,cy,R0,e=>{if(!foe(e.w,s.w)||cloaked(e)||hyp(e.x-cx,e.y-cy)>R0)return;const v=score(e);if(v>bs){bs=v;best=e}});
  for(const e of msList)if(foe(e.w,s.w)&&!cloaked(e)&&hyp(e.x-cx,e.y-cy)-e.r<R0){const v=score(e);if(v>bs){bs=v;best=e}}
  return best}
function shipUpd(s,dt,msList){const u=ust(s),w=G.worlds[s.w],q=w.sq[s.sq];if(s.cloakT>0)s.cloakT-=dt;
  if(s.slowT>0)s.slowT-=dt;if(s.gasT>0)s.gasT-=dt;if(s.boostT>0)s.boostT-=dt;if(s.stormT>0)s.stormT-=dt;if(s.bwT>0)s.bwT-=dt;if(s.empT>0)s.empT-=dt;if(s.shockT>0)s.shockT-=dt;if(s.frozT>0)s.frozT-=dt;
  if(s.acid>0){s.acid-=dt;s.hp-=2*dt;s.by=s.acidBy;if(s.acid<=0)s.acidSt=0}if(s.zdefT>0)s.zdefT-=dt;if(s.capHit>0)s.capHit-=dt;
  if(w.race==='Electrum'){const cm=u.hp*CAPF;if(s.cap==null)s.cap=cm;s.capT=(s.capT||0)+dt;if(s.capT>5&&s.cap<cm)s.cap=Math.min(cm,s.cap+cm/3*dt)}if(s.burn>0){s.burn-=dt;s.hp-=15*dt;s.by=s.burnBy}
  if(s.kb){s.x+=s.kb.vx*dt;s.y+=s.kb.vy*dt;s.x=cl(s.x,-G.B+60,G.B-60);s.y=cl(s.y,-G.B+60,G.B-60);s.kb.t-=dt;if(s.kb.t<=0)s.kb=null}if(s.life!=null){s.life-=dt;if(s.life<=0){s.hp=0;s.expired=true;return}}
  s.st-=dt;if(s.st<=0||!alive(s.tgt)){s.st=.18+R()*.12;s.tgt=findTarget(s,u,q,msList)}
  let gx=s.slot.x,gy=s.slot.y;const t=s.tgt;
  if(u.chase&&alive(t)&&s.hp>u.hp*.35&&q.braceT<=0){const a=time*2+s.id,r=t.isMS?t.r+60:(s.type==='bomber'?50:60);gx=t.x+Math.cos(a)*r;gy=t.y+Math.sin(a)*r}
  const dx=gx-s.x,dy=gy-s.y,d=hyp(dx,dy),sp=q.braceT>0&&!u.chase?0:u.spd*FORMS[q.form].spd*(q.burnT>0?1.8:1)*(w.race==='Procella'?1.2:1)*(s.slowT>0?.8:1)*(s.gasT>0?.7:1)*(s.boostT>0?2:1)*(1+.05*rc(w,'spd'))*(s.frozT>0?0:1)*(s.shockT>0?.2:1);s.moving=d>6&&sp>0;
  if(s.moving){const st=Math.min(d,sp*dt);s.x+=dx/d*st;s.y+=dy/d*st;s.h=turn(s.h,Math.atan2(dy,dx),dt*(u.chase?10:3.3))}else s.h=turn(s.h,s.fh,dt*2.4);
  if(G.walls)for(const W of G.walls){if(!foe(W.w,s.w))continue;for(const p of W.c){const dx2=s.x-p.x,dy2=s.y-p.y,dd=hyp(dx2,dy2),mn=p.r+u.len*.3;if(dd<mn&&dd>0){s.x=p.x+dx2/dd*mn;s.y=p.y+dy2/dd*mn}}}
  if(u.uniq)uniqUpd(s,u,w,q,t,dt);else if(s.type==='flag')flagUpd(s,w,dt);
  s.hit=Math.max(0,s.hit-dt);if(s.shield)s.shield=Math.max(0,s.shield-dt);s.cd-=dt;
  const hf=s.hp/u.hp;if(hf<.55){s.smk-=dt;if(s.smk<=0){s.smk=(.12+hf*.5)/(Q().glow?1:.5);if(inView(s.x,s.y,50)){smoke(s.x-Math.cos(s.h)*u.len*.2,s.y-Math.sin(s.h)*u.len*.2,u.len*.14,1.4,0,0,.55);if(hf<.3)P({k:'f',x:s.x+(R()-.5)*u.len*.3,y:s.y+(R()-.5)*u.len*.3,vx:0,vy:0,r:u.len*.12,gr:u.len*.18,life:.4,t:0,col:'255,140,50'})}}}
  if(s.empT>0||s.frozT>0)return;
  if(u.cannon||u.beam){cannonUpd(s,u,w,q,t,dt,msList);return}
  if(s.inner&&q.form==='testudo'&&q.act&&u.chase==null)return;
  if(s.cd>0||!alive(t)||(q.hold&&u.arc==='side'))return;const g=gap(s,t);if(g>u.range)return;
  if(inArc(s,u,t))fire(s,u,w,q,t,1,false);else if(u.arc==='side'&&g<=u.range*.85&&Math.cos(adiff(s.h,Math.atan2(t.y-s.y,t.x-s.x)))>.82)fire(s,u,w,q,t,.45,false,true)}
const CW={flag:4,bomber:3,cruiser:2.5,flak:2,fighter:1};
function lineHits(x0,y0,a,L,wi,msList,wide){const c=Math.cos(a),sn=Math.sin(a);let end=L,ms=null,wall=null;wide=wide||0;
  if(G.walls)for(const W of G.walls){if(!foe(W.w,wi))continue;for(const p of W.c){const al=(p.x-x0)*c+(p.y-y0)*sn,pp=Math.abs(-(p.x-x0)*sn+(p.y-y0)*c);if(al>0&&al<end&&pp<p.r){end=al-p.r*.6;wall=W}}}
  for(const e of msList){if(!foe(e.w,wi)||!alive(e))continue;const al=(e.x-x0)*c+(e.y-y0)*sn,pp=Math.abs(-(e.x-x0)*sn+(e.y-y0)*c);if(al>0&&al-e.r<end&&pp<e.r*.9){end=Math.max(0,al-e.r*.5);ms=e}}
  let sc=ms?3:0;const hits=[];query(x0+c*end/2,y0+sn*end/2,end/2+60,e=>{if(!foe(e.w,wi)||e.hp<=0)return;const al=(e.x-x0)*c+(e.y-y0)*sn;if(al<0||al>end)return;const pp=Math.abs(-(e.x-x0)*sn+(e.y-y0)*c);if(pp<U[e.type].len*.42+10+wide){sc+=CW[e.type]||3;hits.push(e)}});
  return{sc,end,ms:wall&&ms&&hyp(ms.x-x0,ms.y-y0)>end?null:ms,hits,wall}}
function cannonUpd(s,u,w,q,t,dt,msList){
  if(s.aim>0){s.aim-=dt;s.h=turn(s.h,s.aimA,dt*3);if(s.aim<=0)fireCannon(s,u,w,q,msList);return}
  if(s.moving&&s.slot&&hyp(s.slot.x-s.x,s.slot.y-s.y)>60)return;if(!alive(t)||gap(s,t)>u.range+40)return;
  s.blT=(s.blT||0)-dt;if(s.blT<=0||s.bl==null){s.blT=.45;let best=-1,ba=Math.atan2(t.y-s.y,t.x-s.x),n=0;const cand=[t];query(s.x,s.y,u.range,e=>{if(n<14&&foe(e.w,s.w)&&hyp(e.x-s.x,e.y-s.y)<u.range){cand.push(e);n++}});
    for(const e of msList)if(foe(e.w,s.w)&&gap(s,e)<u.range)cand.push(e);
    for(const e of cand){const a=Math.atan2(e.y-s.y,e.x-s.x),r=lineHits(s.x,s.y,a,u.range,s.w,msList).sc;if(r>best){best=r;ba=a}}s.bl=ba;s.blS=best}
  s.h=turn(s.h,s.bl,dt*1.6);if(s.cd<=0&&s.blS>0&&Math.abs(adiff(s.h,s.bl))<.1){s.aim=s.aim0=u.beam?.9:.75;s.aimA=s.bl;if(inView(s.x,s.y,u.range))sfx('ability',s.x,s.y)}}
function fireCannon(s,u,w,q,msList){if(s.cloakT>0)s.cloakT=0;const a=s.aimA,c=Math.cos(a),sn=Math.sin(a),x0=s.x+c*u.len*.5,y0=s.y+sn*u.len*.5,r=lineHits(x0,y0,a,u.range+60,s.w,msList,u.beam?16:0);SHOOTER=s;
  s.cd=u.rel*(.95+R()*.1);q.lastFire=G.t;s.x-=c*10;s.y-=sn*10;
  for(const e of r.hits){if(u.beam){hurt(e,u.dmg,s.w,'bomber',q,false,s.x,s.y);e.kb={vx:c*2000,vy:sn*2000,t:.5};prismBlast(e,s,c,sn,u.dmg,r.hits);const tq2=sqOf(e);tq2.reformT=Math.max(tq2.reformT,2)}else{e.hp=0;e.by=s.w;e.byS=s}const tq=sqOf(e);tq.morale-=e.type==='fighter'?4:10;tq.noHit=0;tq.lastBy=s.w;if(inView(e.x,e.y,60))spark(e.x,e.y,'255,236,200',6)}
  if(r.ms)hurt(r.ms,u.dmg,s.w,'bomber',q,false,s.x,s.y);SHOOTER=null;if(r.wall)r.wall.hp-=u.dmg*(w.race==='Vulcania'?3:1);
  if(!G.demo&&(s.w===0||r.hits.some(e=>e.w===0)||(r.ms&&r.ms.w===0)))G.combat=3;else if(G.demo)G.hot={x:x0+c*r.end/2,y:y0+sn*r.end/2,t:G.t};
  if(s.w===0&&r.hits.length>=4&&!G.demo)callout(`${u.beam?'GAMMA BEAM':'CANNON'}: ${r.hits.length} SHIPS`);
  const x1=x0+c*r.end,y1=y0+sn*r.end,col=rgb(w.col);if(inView(x0,y0,u.range+80)||inView(x1,y1,80)){if(u.beam){tracer(x0,y0,x1,y1,'170,70,255',20,.75,4);tracer(x0,y0,x1,y1,'215,160,255',8,.6,4);tracer(x0,y0,x1,y1,'255,255,255',2.5,.45,4)}else{tracer(x0,y0,x1,y1,col,9,.55,4);tracer(x0,y0,x1,y1,'255,244,220',3,.4,4)}fxFlash(x0,y0,26,'255,236,200',.18);if(r.ms)fxFlash(x1,y1,30,col,.22);smoke(x0,y0,14,1.4,c*40,sn*40,.5);G.shake=Math.max(G.shake,6)}
  sfx('cannon',s.x,s.y)}
function fire(s,u,w,q,t,mul,volley,bow){if(s.type==='magma'){flameShot(s,u,w,t,mul);s.cd=Math.max(s.cd,-u.rel)+u.rel;q.lastFire=G.t;return}   // v1.8.2: a fixed 5 bursts/s; it used to fire once per frame, so its damage doubled on faster screens
  S.race=w.race;if(s.cloakT>0)s.cloakT=0;SHOOTER=s;hurt(t,u.dmg*mul,s.w,s.type,q,volley,s.x,s.y);
  if(s.type==='flag'){const ex=[];query(s.x,s.y,u.range,e=>{if(e!==t&&e.hp>0&&foe(e.w,s.w)&&!cloaked(e)){const d=hyp(e.x-s.x,e.y-s.y);if(d<u.range)ex.push([d,e])}});ex.sort((a,b)=>a[0]-b[0]);
    for(const[,e]of ex.slice(0,FLAG.extra)){hurt(e,u.dmg*mul*FLAG.xr,s.w,s.type,q,false,s.x,s.y);if(inView(s.x,s.y,u.range)||inView(e.x,e.y,40)){tracer(s.x,s.y,e.x+(R()-.5)*10,e.y+(R()-.5)*10,rgb(w.col),2,.16,1);spark(e.x,e.y,'255,226,190',2)}}}
  if(w.race==='Electrum'&&!t.isMS&&R()<.2){let e2=null,bd=120;query(t.x,t.y,120,e=>{if(e!==t&&e.hp>0&&foe(e.w,s.w)){const d=hyp(e.x-t.x,e.y-t.y);if(d<bd){bd=d;e2=e}}});if(e2){hurt(e2,u.dmg*mul*.5,s.w,s.type,q,false,t.x,t.y);if(inView(t.x,t.y,140))tracer(t.x,t.y,e2.x,e2.y,'255,226,150',1.2,.15,0)}}
  if(s.boostT>0&&w.race==='Electrum'&&!t.isMS){let n=0;query(t.x,t.y,80,e=>{if(n<3&&e!==t&&e.hp>0&&foe(e.w,s.w)&&hyp(e.x-t.x,e.y-t.y)<80){n++;hurt(e,u.dmg*mul*.25,s.w,s.type,q,false,t.x,t.y);if(inView(t.x,t.y,100))tracer(t.x,t.y,e.x,e.y,'255,236,170',1,.12,0)}})}
  SHOOTER=null;s.cd=u.rel*(.9+R()*.2);q.lastFire=G.t;if(!G.demo&&(s.w===0||t.w===0))G.combat=3;else if(G.demo)G.hot={x:t.x,y:t.y,t:G.t};
  const col=rgb(w.col),vis=inView(s.x,s.y,u.range)||inView(t.x,t.y,40);if(!vis)return;
  if(bow){const bx=s.x+Math.cos(s.h)*u.len*.5,by=s.y+Math.sin(s.h)*u.len*.5;tracer(bx,by,t.x+(R()-.5)*12,t.y+(R()-.5)*12,col,1.8,.16,1);fxFlash(bx,by,8,col,.1);sfx('laser',s.x,s.y)}
  else if(u.arc==='side'){const n=s.type==='flag'?5:3,side=Math.sign(Math.sin(adiff(s.h,Math.atan2(t.y-s.y,t.x-s.x))))||1,nx=Math.cos(s.h+side*PI/2),ny=Math.sin(s.h+side*PI/2);
    for(let k=0;k<n;k++){const o=(k/(n-1)-.5)*u.len*.7,mx=s.x+Math.cos(s.h)*o+nx*u.len*.18,my=s.y+Math.sin(s.h)*o+ny*u.len*.18;
      tracer(mx,my,t.x+(R()-.5)*16,t.y+(R()-.5)*16,volley&&!D3?'255,246,225':col,volley?4.5:(s.type==='flag'?3:2.2),volley?.34:.2,1);fxFlash(mx+nx*4,my+ny*4,volley?16:9,volley?'255,240,200':col,.12)}
    if(!volley)sfx('broad',s.x,s.y);if(volley)G.shake=Math.max(G.shake,3)}
  else if(s.type==='flak'){tracer(s.x,s.y,t.x+(R()-.5)*24,t.y+(R()-.5)*24,col,1.2,.09,2);if(R()<.6)fxFlash(t.x+(R()-.5)*30,t.y+(R()-.5)*30,10,'255,220,160',.12);sfx('flak',s.x,s.y)}
  else if(s.type==='bomber'){tracer(s.x,s.y,t.x,t.y,'255,170,90',5,.35,3);explosion(t.x,t.y,18,'255,170,90');sfx('bomb',s.x,s.y)}
  else{tracer(s.x+Math.cos(s.h)*u.len*.5,s.y+Math.sin(s.h)*u.len*.5,t.x,t.y,col,1.6,.12,2);sfx('laser',s.x,s.y)}
  spark(t.x,t.y,'255,226,190',volley?7:3);if(t.isMS)t.shimmer=.3}
function autoVolley(w,k,ms){const q=w.sq[k],br=ms.filter(s=>U[s.type].arc==='side');if(br.length<2){if(q.hold&&q.charge>=.5)volley(w,k);return}
  let inR=0;for(const s of br)if(alive(s.tgt)&&gap(s,s.tgt)<=ust(s).range)inR++;let nearE=0;query(q.x,q.y,700,e=>{if(foe(e.w,w.i)&&!cloaked(e))nearE++});
  if(!q.hold){if(nearE>0){q.hold=true;q.charge=0}}else if(inR>=Math.ceil(br.length/2)&&q.charge>=.5)volley(w,k);else if(nearE===0&&q.charge>=1)q.hold=false}
function volley(w,k){const q=w.sq[k];if(!q.hold)return;const mul=1+q.charge*(q.form==='line'?1:.8);let n=0;const msList=G.worlds.filter(o=>o.alive).map(o=>o.ms);
  for(const s of G.ships){if(s.w!==w.i||s.sq!==k)continue;const u=U[s.type];if(u.arc!=='side')continue;let t=s.tgt;
    if(!alive(t)||gap(s,t)>u.range*1.1||!inArc(s,u,t))t=findTarget(s,u,q,msList);if(t&&gap(s,t)<=u.range*1.1&&inArc(s,u,t)){fire(s,u,w,q,t,mul,true);n++}}
  q.hold=false;q.charge=0;if(n){sfx('volley',q.x,q.y);if(!w.ai){G.stats.volleys++;if(mul>1.7)G.stats.perfect++;callout(mul>1.7?'PERFECT VOLLEY!':'VOLLEY!')}}else if(!w.ai)note('No targets in broadside arc. Volley wasted.')}
function useAb(w,k,a){const q=w.sq[k];if(!q||q.brokenT>0)return false;
  if(a==='volley'){if(!q.hold){q.hold=true;q.charge=0;if(!w.ai)sfx('ability')}else volley(w,k);return true}
  if(q.cd[a]>0)return false;q.cd[a]=AB[a].cd;if(a==='rally'){q.morale=100;q.rallyT=3}else if(a==='burn')q.burnT=5;else if(a==='brace')q.braceT=6;
  if(!w.ai){sfx('ability');note(`${q.n}: ${AB[a].n}!`)}return true}
function mineUpd(m,dt){m.rot+=dt*m.vr;const pres={},RR=m.ring;query(m.x,m.y,RR,s=>{if(hyp(s.x-m.x,s.y-m.y)<RR)pres[s.w]=(pres[s.w]||0)+1});
  if(m.owner!=null&&!G.worlds[m.owner].alive){m.owner=null;m.colony=null}
  const c=m.colony;if(c){if(c.hp<=0){m.colony=null;logE(`Colony on ${m.name} destroyed${c.by!=null&&G.worlds[c.by]?' by '+G.worlds[c.by].name:''}.`,G.worlds[c.w]?G.worlds[c.w].col:'#aaa',c.w===0||c.by===0);const ow=G.worlds[m.owner];if(c.by!=null&&G.worlds[c.by]&&(!ow||foe(c.by,ow.i))){G.worlds[c.by].alloy+=PLUNDER*m.rich;if(c.by===0)note(`Plundered the colony on ${m.name}: +${PLUNDER*m.rich} alloy.`)}explosion(m.x,m.y,90,rgb(ow?ow.col:'#ffffff'),true);sfx('bigboom',m.x,m.y);
      if(ow&&!foe(ow.i,0)){callout('COLONY LOST');note(`Colony on ${m.name} destroyed. The mine can now be captured.`)}else if(c.by===0||(c.by!=null&&!foe(c.by,0))){callout('COLONY DESTROYED');note(`Enemy colony on ${m.name} destroyed. Hold the ring to capture it.`)}m.owner=null;m.prog=0;m.cl=null}
    else{c.hit=Math.max(0,c.hit-dt);if(c.bt<COL.time){c.bt+=dt;c.hp=Math.min(c.max,c.hp+c.max*.65/COL.time*dt);if(c.bt>=COL.time)logE(`${G.worlds[c.w].name} established a colony on ${m.name}.`,G.worlds[c.w].col,!foe(c.w,0));if(c.bt>=COL.time&&!foe(c.w,0)){callout('COLONY ESTABLISHED');note(`Colony on ${m.name} online: +${COL.yield} alloy/s, +${COL.sup} supply, orbital defence.`)}}
      else{if(G.t-c.lastHitT>MSREGENDELAY&&(Math.floor(G.t*2)%2||calm(m.x,m.y,c.w)))c.hp=Math.min(c.max,c.hp+COL.regen*dt);c.cd-=dt;if(c.cd<=0){let e=null,bd=COL.range+(m.rich>1?80:0);query(m.x,m.y,bd,s=>{if(foe(s.w,c.w)){const d=hyp(s.x-m.x,s.y-m.y);if(d<bd){bd=d;e=s}}});
        if(e){c.cd=COL.rel*(m.rich>1?.6:1);hurt(e,COL.dmg,c.w,'ms',null,false,m.x,m.y);if(inView(m.x,m.y,COL.range)){tracer(m.x,m.y,e.x,e.y,rgb(G.worlds[c.w].col),1.6,.14,2);sfx('laser',m.x,m.y)}}}}}}
  const teams=new Set(Object.keys(pres).map(k=>G.worlds[k].team));m.contested=teams.size>1;m.blocked=false;
  if(colOf(m)&&teams.size&&[...teams].some(tm=>tm!==(G.worlds[m.owner]||G.worlds[colOf(m).w]).team)){m.blocked=true;m.prog=0;m.cl=null;return}
  if(teams.size===1){const tm=[...teams][0];if(m.owner!=null&&G.worlds[m.owner].team===tm){m.prog=Math.max(0,m.prog-dt);m.cl=null;return}
    const cw=+Object.keys(pres).sort((a,b)=>(a==0?-1:b==0?1:0)||pres[b]-pres[a])[0];if(m.cl!==cw){m.cl=cw;m.prog=0}m.prog+=dt;
    if(m.prog>=G.claim*(m.rich>1?1.5:1)){const prev=m.owner;m.owner=cw;m.prog=0;m.cl=null;const w=G.worlds[cw];logE(`${w.name} ${prev!=null&&prev!==cw?'seized':'claimed'} ${m.name}${prev!=null&&prev!==cw&&G.worlds[prev]?' from '+G.worlds[prev].name:''}.`,w.col,!foe(cw,0)||(prev!=null&&!foe(prev,0)));if(inView(m.x,m.y,200))fxFlash(m.x,m.y,160,rgb(w.col),.5);
      if(!foe(cw,0)){sfx('claim');callout(m.rich>1?'AURUM CLAIMED':'MINE CLAIMED');note(`${w.name} claimed ${m.name}: +${MINE*m.rich} alloy/s, +${SUPMINE*m.rich} supply.`)}else if(m.rich>1){sfx('alert');callout('ENEMY HOLDS AURUM');note(`${w.name} has claimed Aurum, the rich planet at the centre.`)}if(prev!=null&&!foe(prev,0)&&m.rich===1){sfx('alert');note(`${w.name} seized ${m.name}!`)}}}
  else m.prog=Math.max(0,m.prog-dt*.5)}

/* ================= AI ================= */
function centroid(list){let x=0,y=0;for(const s of list){x+=s.x;y+=s.y}return list.length?{x:x/list.length,y:y/list.length}:null}
function setA(q,x,y){if(q.brokenT>0)return;q.x=cl(x,-G.B+100,G.B-100);q.y=cl(y,-G.B+100,G.B-100)}
function pickType(w,P){const fs=G.ships.filter(s=>foe(s.w,w.i)),n=Math.max(1,fs.length),fr=t=>fs.filter(s=>s.type===t).length/n,mix={...P.mix};
  if(G.diff.skill>0){mix.fighter=(mix.fighter||0)+fr('bomber')*1.2;mix.flak=(mix.flak||0)+fr('fighter')*.6;if(G.worlds.some(o=>foe(o.i,w.i)&&o.sq.some(q=>q.form==='testudo'||q.form==='square')))mix.bomber=(mix.bomber||0)+.15;mix.cruiser=(mix.cruiser||0)+fr('flak')*.5}
  if(w.tier>=3&&RUNIQ[w.race]){mix[RUNIQ[w.race]]=.22}
  if(G.diff.skill>0)ctrMix(w,mix);
  const opts=Object.entries(mix).filter(([k])=>unlocked(w,k));let r=R()*opts.reduce((a,[,v])=>a+v,0);for(const[k,v]of opts){r-=v;if(r<=0)return k}return'cruiser'}
function aiForm(w,k,ms,sk){const q=w.sq[k];if(!ms.length||q.formCd>0||q.brokenT>0)return;const c0=centroid(ms);let want='line';
  if(c0&&hyp(c0.x-q.x,c0.y-q.y)>650)want='spear';
  else{let air=0,es=null,ed=950;query(q.x,q.y,950,e=>{if(!foe(e.w,w.i))return;if(e.type==='fighter'||e.type==='bomber')air++;const d=hyp(e.x-q.x,e.y-q.y);if(d<ed&&e.type!=='fighter'&&e.type!=='bomber'){ed=d;es=e}});
    let cn=0;query(q.x,q.y,900,e=>{if(foe(e.w,w.i)&&e.type==='bomber')cn++});
    if(air>4&&cn<2)want=sk>1&&ms.length>=FORMS.testudo.min&&R()<.5?'testudo':'square';else if(air>4)want='line';else if(es&&sk>0&&cn===0&&ms.length>=10&&R()<.25)want='testudo';else if(es&&sk>0){const eq=sqOf(es);want=eq.act?COUNTER[eq.form]:'line'}else want=k===2?'pincer':'line'}
  if(sk>0)want=ctrForm(w,q,want);
  if(want==='testudo'&&ms.length<FORMS.testudo.min)want='square';if(want!=='testudo'&&FORMS[want].min>1&&lineCount(w,k)<FORMS[want].min)want=want==='square'?'line':'spear';setFormation(w,k,want,true)}
const TACW={Rusher:{direct:4,swarm:3,flank:2,pincer:1,feint:1,siege:1,aurum:2},Turtle:{direct:1,siege:4,flank:2,pincer:2,feint:1,swarm:0,aurum:2},Raider:{direct:1,feint:4,swarm:3,flank:3,pincer:1,siege:1,aurum:1},Expander:{direct:2,aurum:4,pincer:3,flank:2,siege:2,feint:1,swarm:1}};
const RTAC={Electrum:{blitz:3},Procella:{blitz:3,multiraid:1},Gelida:{siege:2},Terra:{siege:1,direct:1},Arida:{swarm:2,multiraid:2},Acidus:{swarm:1,pincer:1},Gemma:{siege:2},Vulcania:{blitz:2,direct:1}};
function aiEvents(w,mine,by){const E=G.ev;
  for(const C of E.comets)if(C.warn>0)for(let k=0;k<w.sq.length;k++){const q=w.sq[k];if(q.dead)continue;const sh=by(k);if(!sh.length)continue;const c=centroid(sh),d=segDist(c.x,c.y,C.x0,C.y0,C.x1,C.y1);
    if(d<260){const dx=C.x1-C.x0,dy=C.y1-C.y0,L=hyp(dx,dy),nx=-dy/L,ny=dx/L,sg=Math.sign((c.x-C.x0)*nx+(c.y-C.y0)*ny)||1;setA(q,c.x+nx*sg*420,c.y+ny*sg*420)}}
  if(w.attacking&&w.tgt){const A=w.sq[0],T=w.tgt.k==='ms'?w.tgt.o.ms:w.tgt;for(let i=0;i<2;i++){const h=E.bh[i],o=E.bh[1-i],dd=hyp(A.x-T.x,A.y-T.y);if(hyp(A.x-h.x,A.y-h.y)+hyp(o.x-T.x,o.y-T.y)<dd*.55&&hyp(A.x-h.x,A.y-h.y)<dd*.5){setA(A,h.x,h.y);break}}}}
function pickTac(w,P,sk,mine,rich){const base={...(TACW[w.pers]||TACW.Rusher),blitz:1,multiraid:w.pers==='Raider'?3:1},rb=RTAC[w.race]||{};for(const k in rb)base[k]=(base[k]||0)+rb[k];const o=[];for(const k in base){let v=base[k];if(sk===0&&k!=='direct'&&k!=='aurum')v*=.25;
    if(k==='siege'&&!mine.some(s=>s.type==='bomber'))v=0;if(k==='swarm'&&mine.filter(s=>s.type==='fighter').length<8)v=0;if(k==='aurum'&&(!rich||rich.owner===w.i))v=0;
    if((k==='flank'||k==='pincer'||k==='blitz')&&mine.filter(s=>s.sq===1).length<3)v=0;if(k==='multiraid'&&(mine.filter(s=>s.type==='fighter'&&s.sq<3).length<8||!G.mines.some(m=>m.owner!=null&&foe(m.owner,w.i))))v=0;if(k===w.lastTac)v*=.35;if(v>0)o.push([k,v])}
  if(!o.length)return'direct';let r=R()*o.reduce((a,[,v])=>a+v,0);for(const[k,v]of o){r-=v;if(r<=0)return k}return o[0][0]}
function tgDone(w,tg){if(!tg)return true;if(tg.k==='ms')return!tg.o.alive;if(tg.k==='mine')return tg.m.owner!=null&&!foe(tg.m.owner,w.i)&&!(tg.m.owner===w.i&&tg.m.contested);return G.t-(tg.t0||0)>25}
function pickTgt(w,foes,strength){const ally=G.diff.skill>0&&G.worlds.find(o=>o!==w&&o.alive&&!foe(o.i,w.i)&&o.attacking&&!tgDone(w,o.tgt));const t=ally?ally.tgt:aiTargets(w,foes,strength)[0];if(t&&t.t0==null)t.t0=G.t;return t}
function aiTargets(w,foes,strength){const out=[],ms=w.ms,rich=G.mines.find(m=>m.rich>1);
  if(rich&&(rich.owner==null||foe(rich.owner,w.i)))out.push({x:rich.x,y:rich.y,v:3.2+(w.pers==='Expander'?1:0),k:'mine',m:rich});
  for(const m of G.mines)if(m.rich===1&&m.owner!=null&&foe(m.owner,w.i))out.push({x:m.x,y:m.y,v:(colOf(m)?1.6:1.4)+(w.pers==='Raider'?1:0),k:'mine',m});
  for(const o of foes){if(cloaked(o.ms))continue;const n=G.ships.filter(s=>s.w===o.i).length;out.push({x:o.ms.x,y:o.ms.y,v:1+(G.t>ESC?2:0)+(G.t>720?3+(1-o.ms.hp/o.ms.max)*4:0)+(strength>=12?1:0)+(o.ms.hp<o.ms.max*.5?1.2:0)+(G.mode==='ffa'?n/40:0),k:'ms',o})}
  for(const o of foes)o.sq.forEach((q,k)=>{const sh=G.ships.filter(s=>s.w===o.i&&s.sq===k&&!cloaked(s));if(!sh.length)return;const c=centroid(sh);if(sh.length<=strength*.7&&hyp(c.x-ms.x,c.y-ms.y)<2200)out.push({x:c.x,y:c.y,v:2.3,k:'sq'})});
  for(const t of out)t.s=t.v/(1+hyp(t.x-ms.x,t.y-ms.y)/2400);out.sort((a,b)=>b.s-a.s);return out}
function aiTick(w){const P=PERS[w.pers],sk=G.diff.skill,foes=G.worlds.filter(o=>o.alive&&o.team!==w.team);if(!foes.length)return;
  let fm=foes[0].ms,bd=1e9;for(const o of foes){const d=hyp(o.ms.x-w.ms.x,o.ms.y-w.ms.y);if(d<bd){bd=d;fm=o.ms}}
  const mine=G.ships.filter(s=>s.w===w.i),by=k=>mine.filter(s=>s.sq===k),wp=(WAVE[w.pers]||100)*(WAVEDIFF[G.diffName]||1)*(G.t>720?.5:1);
  if(w.nextWave==null)w.nextWave=P.first*(WAVEDIFF[G.diffName]||1);
  let saving=false;{const eager=w.pers==='Expander'||w.pers==='Turtle',nc=G.mines.filter(m=>m.owner===w.i&&colOf(m)).length,own=G.mines.filter(m=>m.owner===w.i&&!colOf(m)&&!m.contested).sort((a,b)=>b.rich-a.rich),cm=nc<(eager?3:2)?own[0]:null;
    if(cm&&G.t>(eager?100:150)&&mine.length>=(cm.rich>1?6:eager?10:14)){if(w.alloy>=colCost(cm))colonise(w,cm);else saving=cm.rich>1||mine.length>=16}}
  // v1.5: ships come first: big upgrades only with a real fleet, and never hoard while weak
  const fleetOK=supUsed(w)>=supCap(w)*(w.tier>=3?.5:.3);
  const nt=w.tier+1;if(!w.res&&TIERS[nt]&&G.t>P.tierAt[nt]&&!saving&&(nt<3||fleetOK)){if(w.alloy>=TIERS[nt].cost){w.alloy-=TIERS[nt].cost;w.res={tier:nt,t:0}}else saving=mine.length>=8&&fleetOK}
  aiResearch(w,P,saving);aiSuperweapon(w);
  const qmax=bays(w)+2+(w.alloy>900?3:0);for(let b=0;b<(w.alloy>900?6:3);b++){if(w.queue.length>=qmax||(saving&&w.alloy<1200))break;const hasF=mine.some(s=>s.type==='flag')||w.queue.some(q=>q.type==='flag');
    if(!w.want)w.want=(w.tier>=3&&!hasF)?'flag':pickType(w,P);const u=U[w.want];
    if(supUsed(w)+u.sup<=supCap(w)&&w.alloy>=costOf(w,w.want)){const t=w.want;w.want=null;w.alloy-=costOf(w,t);const cnt=k=>by(k).length+w.queue.filter(q=>q.sq===k).length;
      const rt=P.raid?[.45,.25,.3]:w.pers==='Turtle'?[.4,.4,.2]:[.52,.28,.2],tot=cnt(0)+cnt(1)+cnt(2)+1;let sq=0,lo=1e9;if(t!=='flag'&&!(U[t].uniq&&R()<.8))for(let k=0;k<3;k++){const v=cnt(k)/tot/rt[k]-(k===1&&cnt(1)<4?9:0)-(k===2&&cnt(2)<3?8:0);if(v<lo){lo=v;sq=k}}w.queue.push({type:t,sq,t:0})}else{if(supUsed(w)+u.sup>supCap(w))w.want=null;break}}
  const toF=Math.atan2(fm.y-w.ms.y,fm.x-w.ms.x),A=w.sq[0],B=w.sq[1],C=w.sq[2],an=by(0).length,strength=mine.length,rich=G.mines.find(m=>m.rich>1);
  const allIn=w.attacking&&(supUsed(w)>=supCap(w)*.72||G.t>330),cStr=by(2).length;
  const tpos=tg=>tg?(tg.k==='ms'?{x:tg.o.ms.x,y:tg.o.ms.y}:{x:tg.x,y:tg.y}):null,dir=(a,r)=>({x:Math.cos(a)*r,y:Math.sin(a)*r});
  // v1.8: an outnumbered world stops feeding ships into lost fights: it holds its home mines and rebuilds until the odds improve
  const near=foes.reduce((a,o)=>Math.max(a,supUsed(o)),0),behind=sk>0&&G.worlds.length===2&&G.t<900&&near>8&&supUsed(w)<near*.75;
  // but never for more than two minutes at a time, so it still comes out to fight
  if(behind&&G.t-(w.waveT||0)<120){if(w.attacking&&supUsed(w)<near*.6){w.attacking=false;w.tgt=null;w.tac=null}if(!w.attacking)w.nextWave=Math.max(w.nextWave,G.t+8)}
  let threat=null;if(sk>0){let bn=0;for(const o of foes)o.sq.forEach((q,k)=>{const sh=G.ships.filter(s=>s.w===o.i&&s.sq===k);if(!sh.length)return;const c=centroid(sh);if(hyp(c.x-w.ms.x,c.y-w.ms.y)<1500&&sh.length<=by(1).length*1.3+2&&sh.length>bn){bn=sh.length;threat=c}})}
  let bDone=false,cDone=false;
  if(w.attacking){const tg=w.tgt,done=tgDone(w,tg),force=an+(w.tac==='flank'||w.tac==='pincer'||allIn?by(1).length:0);
    if(force<Math.max(2,Math.ceil((w.attackStart||4)*.4))||A.brokenT>0){w.attacking=false;w.nextWave=G.t+(sk>0?25:45);w.tgt=null;if(w.tac)w.lastTac=w.tac;w.tac=null}
    else{if(done||G.t-w.tgtT>50){w.tgt=pickTgt(w,foes,strength);w.tgtT=G.t}
      const T=tpos(w.tgt);if(T){const el=G.t-w.tacT,a0=Math.atan2(A.y-T.y,A.x-T.x),off=w.tgt.k==='ms'?340:w.tgt.k==='mine'?(w.tgt.m.rich>1?60:30):60,dA=hyp(A.x-T.x,A.y-T.y);
        const go=(q,ang,r)=>setA(q,T.x+Math.cos(ang)*r,T.y+Math.sin(ang)*r);
        switch(w.tac){
        case'flank':go(A,a0,off);{const side=w.tacSide||1,ph2=dA<850||el>16;go(B,a0+side*(ph2?1.25:1.45),ph2?off+40:760);bDone=true}break;
        case'pincer':{const ph2=el>13||dA<760;go(A,a0+(ph2?.35:.85),ph2?off:780);go(B,a0-(ph2?.35:.85),ph2?off:780);bDone=true}break;
        case'feint':{if(el<14){const st=w.stage||(w.stage={x:(w.ms.x+T.x)/2,y:(w.ms.y+T.y)/2});setA(A,st.x,st.y);const d=w.decoy;if(d){setA(C,d.x,d.y);cDone=true}}else go(A,a0,off)}break;
        case'siege':{const hasB=by(0).some(s=>s.type==='bomber');if(hasB&&el<20&&w.tgt.k!=='sq')go(A,a0,Math.max(off,U.bomber.range-60));else go(A,a0,off)}break;
        case'swarm':go(A,a0,off);go(C,a0+.6,off+80);cDone=true;break;
        case'blitz':go(A,a0,off);go(B,a0+.5,off+40);bDone=true;if(el<1){useAb(w,0,'burn');useAb(w,1,'burn')}break;
        case'multiraid':go(A,a0,el<20?Math.max(off,700):off);break;
        case'aurum':go(A,a0,off);if(rich){setA(B,rich.x+Math.cos(a0+1.6)*220,rich.y+Math.sin(a0+1.6)*220);bDone=true}break;
        default:go(A,a0,off)}}}}
  else{setA(A,w.ms.x+Math.cos(toF)*520,w.ms.y+Math.sin(toF)*520);
    if(G.t>=w.nextWave&&an>=3){w.attacking=true;w.attackStart=an+(by(1).length>>1);w.tgt=pickTgt(w,foes,strength);w.tac=pickTac(w,P,sk,mine,rich);w.tacT=G.t;w.waveT=G.t;w.tacSide=R()<.5?1:-1;w.stage=null;
      if(w.tac==='aurum'&&rich&&(rich.owner==null||foe(rich.owner,w.i))){w.tgt={x:rich.x,y:rich.y,k:'mine',m:rich,t0:G.t}}
      if(w.tac==='multiraid'){const fs=mine.filter(s=>s.type==='fighter'&&s.sq<3),tg=G.mines.filter(m=>m.owner!=null&&foe(m.owner,w.i)).sort(()=>R()-.5).slice(0,3);tg.forEach((m,i)=>{const grp=fs.slice(i*4,i*4+4);if(grp.length>=3){const k=detach(w,grp,m.x,m.y);if(k>=0){w.sq[k].scout=G.t+40;w.sq[k].form='spear'}}})}
      if(w.tac==='feint'){const T=tpos(w.tgt),dm=G.mines.filter(m=>m.owner!=null&&foe(m.owner,w.i)).sort((a,b)=>hyp(b.x-T.x,b.y-T.y)-hyp(a.x-T.x,a.y-T.y))[0];w.decoy=dm?{x:dm.x,y:dm.y}:null}
      w.tgtT=G.t;w.nextWave=G.t+wp;if(w.tgt&&((w.tgt.k==='ms'&&!foe(w.tgt.o.i,0))||(w.tgt.k==='mine'&&w.tgt.m.owner!=null&&!foe(w.tgt.m.owner,0))))logE(`${w.name} launched an attack wave${w.tgt.k==='ms'?' on '+w.tgt.o.name:w.tgt.k==='mine'?' on '+w.tgt.m.name:''}.`,w.col,w.tgt.k==='ms'&&w.tgt.o.i===0);if(!G.demo&&w.tgt&&((w.tgt.k==='ms'&&w.tgt.o.i===0)||(w.tgt.k==='mine'&&w.tgt.m.owner===0))){G.warnT=G.t;sfx('wave');pingAlert(w.sq[0].x,w.sq[0].y)}}}
  // v1.2: squad reassignment and scouting detachments
  if(!w.attacking&&G.t>=w.nextWave-3&&an<5){const pool=[...by(1).slice(4),...by(2).slice(3)].filter(s=>s.type!=='fighter'||R()<.5);if(an+pool.length>=5)assignShips(w,pool,0)}
  if(sk>0&&!G.demo&&(w.scoutT==null||G.t>w.scoutT)){w.scoutT=G.t+50+R()*40;const fs=mine.filter(s=>s.type==='fighter'&&s.sq<3);if(fs.length>=8){const tg=G.mines.filter(m=>m.owner!=null&&foe(m.owner,w.i)&&!colOf(m)).sort(()=>R()-.5)[0]||{x:(R()-.5)*G.B,y:(R()-.5)*G.B};const k=detach(w,fs.slice(0,3),tg.x,tg.y);if(k>=0){w.sq[k].scout=G.t+35;w.sq[k].form='spear'}}}
  for(let k=3;k<w.sq.length;k++){const q=w.sq[k];if(q.dead)continue;const sh=by(k);if(!sh.length)continue;if(G.t>(q.scout||0)||q.morale<40)assignShips(w,sh,2)}
  if(w.order)cDone=allyOrder(w,A,C,toF)||cDone;
  if(sk>0)aiManeuvers(w,[A,B,C],by);
  aiForm(w,0,by(0),sk);
  if(!bDone){if(allIn){setA(B,A.x+Math.cos(A.f+PI/2)*300,A.y+Math.sin(A.f+PI/2)*300)}else if(threat)setA(B,threat.x,threat.y);else setA(B,w.ms.x+Math.cos(toF)*300,w.ms.y+Math.sin(toF)*300)}
  aiForm(w,1,by(1),sk);
  if(!cDone){let mines=G.mines.filter(m=>(m.owner==null||foe(m.owner,w.i))&&(!colOf(m)||cStr>=7)&&(!behind||hyp(m.x-w.planet.x,m.y-w.planet.y)<1200));
    mines.sort((a,b)=>{const sa=(a.rich>1&&cStr>=5?-2500:0)+(P.raid&&a.owner!=null?-1500:0)+hyp(a.x-w.ms.x,a.y-w.ms.y),sb=(b.rich>1&&cStr>=5?-2500:0)+(P.raid&&b.owner!=null?-1500:0)+hyp(b.x-w.ms.x,b.y-w.ms.y);return sa-sb});
    if(allIn&&G.t>400)setA(C,A.x-Math.cos(A.f+PI/2)*300,A.y-Math.sin(A.f+PI/2)*300);else if(mines[0])setA(C,mines[0].x,mines[0].y);else if(rich&&rich.owner===w.i)setA(C,rich.x+Math.cos(toF)*140,rich.y+Math.sin(toF)*140);else setA(C,w.ms.x+Math.cos(toF+.9)*420,w.ms.y+Math.sin(toF+.9)*420)}
  aiForm(w,2,by(2),sk);
  if(G.ev&&sk>0)aiEvents(w,mine,by);
  {const p=w.planet,ha=Math.atan2(-p.y,-p.x),ms=w.ms;let tx,ty,threat=0;query(ms.x,ms.y,650,e=>{if(foe(e.w,w.i)&&!cloaked(e))threat++});
    ms.esc=-1;if(ms.hp<ms.max*.35||(threat>8&&!w.attacking)){tx=p.x+Math.cos(ha)*170;ty=p.y+Math.sin(ha)*170;if(sk>0&&threat>3&&ms.hp<ms.max*.35)msAbility(w,'cloak')}
    else if(w.attacking&&ms.hp>ms.max*.5){if(sk>0&&(G.t>420||w.tier>=4))ms.esc=0;const a=Math.atan2(ms.y-A.y,ms.x-A.x);tx=A.x+Math.cos(a)*430;ty=A.y+Math.sin(a)*430;
      if((A.fightT>0||threat>2)&&hyp(ms.x-A.x,ms.y-A.y)<MS.shR+150&&(sk>0||R()<.3))msAbility(w,'shield');if(sk>1&&G.t-w.tacT<2&&(w.tac==='flank'||w.tac==='feint'||w.tac==='siege')&&R()<.5)msAbility(w,'cloak')}
    else{if(sk>0&&threat>4)msAbility(w,'shield');const om=G.mines.filter(m=>m.owner===w.i&&hyp(m.x-p.x,m.y-p.y)<1600),c0=om.length?centroid(om):null,ph=G.t*.04+w.i*1.7;
      let bx=c0?p.x*.6+c0.x*.4:p.x+Math.cos(ha)*420,by=c0?p.y*.6+c0.y*.4:p.y+Math.sin(ha)*420;tx=bx+Math.cos(ph)*150;ty=by+Math.sin(ph*1.3)*150;
      const dh=hyp(tx-p.x,ty-p.y);if(dh>700){tx=p.x+(tx-p.x)/dh*700;ty=p.y+(ty-p.y)/dh*700}}
    if(tx==null){tx=ms.tx;ty=ms.ty}
    for(const o of foes){const d=hyp(tx-o.ms.x,ty-o.ms.y);if(d<900&&!(w.attacking&&ms.hp>ms.max*.5)){const a=Math.atan2(ty-o.ms.y,tx-o.ms.x);tx=o.ms.x+Math.cos(a)*900;ty=o.ms.y+Math.sin(a)*900}}
    ms.tx=cl(tx,-G.B+200,G.B-200);ms.ty=cl(ty,-G.B+200,G.B-200)}
  w.sq.forEach((q,k)=>{const ms=by(k);if(!ms.length||q.brokenT>0)return;
    if(q.morale<35)useAb(w,k,'rally');if(sk<1)return;
    const c=centroid(ms);if(c&&hyp(c.x-q.x,c.y-q.y)>900&&R()<.5)useAb(w,k,'burn');
    if(sk>0&&!q.autoV&&R()<(sk>1?.6:.35))q.autoV=true;
    const br=q.autoV?[]:ms.filter(s=>U[s.type].arc==='side');if(br.length>=2){let inR=0,nearE=0;for(const s of br){if(alive(s.tgt)&&gap(s,s.tgt)<=U[s.type].range)inR++}
      query(q.x,q.y,520,e=>{if(foe(e.w,w.i))nearE++});
      if(!q.hold&&nearE>0&&inR===0)useAb(w,k,'volley');else if(q.hold&&inR>=Math.ceil(br.length/2)&&(q.charge>=(sk>1?.9:.6)||q.morale<45))useAb(w,k,'volley');else if(q.hold&&nearE===0&&q.charge>=1)q.hold=false}
    if(sk>0&&q.morale<50)useAb(w,k,'rally');if(sk>0&&q.fightT>0&&ms.length>=4){let inc=0;query(q.x,q.y,420,e=>{if(foe(e.w,w.i)&&e.type==='bomber'&&e.aim>0)inc++});if(inc>0||(ms.reduce((a,s)=>a+s.hp/U[s.type].hp,0)/ms.length<.45&&R()<.3))useAb(w,k,'brace')}
    if(sk>1&&k===1&&q.morale<60&&!w.attacking)useAb(w,k,'brace')})}

/* v1.4.2: the mothership can escort a squad (follows 300 behind its line) */
function setEscort(w,k){const m=w.ms;if(k==null||k<0){m.esc=-1;return}const q=w.sq[k];if(!q||q.dead)return;m.esc=k}

/* v1.5.2 Glacier Wright sentries: icy shots (frost bolt, shard burst, brief chill) */
const WSR=1050;
function icyShot(x0,y0,x1,y1){tracer(x0,y0,x1,y1,'200,240,255',2.2,.18,1);tracer(x0,y0,x1,y1,'255,255,255',.9,.12,1);
  P({k:'fl',x:x1,y:y1,vx:0,vy:0,r:26,life:.25,t:0,col:'190,235,255'});for(let i=0;i<4;i++){const a=R()*TAU,v=60+R()*120;P({k:'s',x:x1,y:y1,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:1.3,life:.4+R()*.3,t:0,col:i%2?'225,245,255':'170,220,255'})}
  P({k:'fl',x:x0,y:y0,vx:0,vy:0,r:18,life:.15,t:0,col:'220,245,255'})}

/* v1.6 race reworks */
const CAPF=.10;
function meltWall(W,dt){let m=0;if(G.zones)for(const z of G.zones)if(z.k==='lava'&&foe(z.w,W.w))for(const c2 of W.c)if(hyp(c2.x-z.x,c2.y-z.y)<z.r+c2.r){m+=160;break}
  query(W.c[1].x,W.c[1].y,200,e=>{if(e.type==='magma'&&e.hp>0&&foe(e.w,W.w))for(const c2 of W.c)if(hyp(c2.x-e.x,c2.y-e.y)<c2.r+60){m+=450;break}});
  if(m){W.hp-=m*dt;if(inView(W.c[1].x,W.c[1].y,200)&&R()<dt*14){const c2=W.c[R()*3|0];smoke(c2.x+(R()-.5)*50,c2.y+(R()-.5)*50,10,1.4,0,-20,.6);P({k:'f',x:c2.x+(R()-.5)*40,y:c2.y+(R()-.5)*40,vx:0,vy:-30,r:8,gr:10,life:.6,t:0,col:'255,150,70'})}}}

/* v1.6 unique-unit hit effects */
let SPL=false;
/* Bulwark: every hit bursts onto enemies around the target */
function bulSplash(t,sh,d){SPL=true;const R0=140;query(t.x,t.y,R0,e=>{if(e!==t&&e.hp>0&&foe(e.w,sh.w)&&hyp(e.x-t.x,e.y-t.y)<R0)hurt(e,d*.45,sh.w,'cruiser',null,false,t.x,t.y)});SPL=false;
  if(inView(t.x,t.y,R0)){P({k:'rg',x:t.x,y:t.y,vx:0,vy:0,r:R0,life:.35,t:0,col:'150,210,255'});fxFlash(t.x,t.y,R0,'170,220,255',.35)}}
/* Dynamo: the bolt arcs to every enemy nearby and through the target's whole squad, shocking them (speed x0.2) */
function dynChain(t,sh,d){SPL=true;const set=[t],seen=new Set([t]);query(t.x,t.y,240,e=>{if(!seen.has(e)&&e.hp>0&&foe(e.w,sh.w)&&hyp(e.x-t.x,e.y-t.y)<240){seen.add(e);set.push(e)}});
  const near=new Set(set);for(const e of G.ships)if(set.length<30&&!seen.has(e)&&e.hp>0&&e.w===t.w&&e.sq===t.sq&&hyp(e.x-t.x,e.y-t.y)<600){seen.add(e);set.push(e)}
  // order the chain: each link jumps to the nearest unvisited ship
  const pts=[{x:sh.x,y:sh.y}],left=set.slice();let cur=sh;while(left.length){let bi=0,bd=1e9;for(let i=0;i<left.length;i++){const dd=hyp(left[i].x-cur.x,left[i].y-cur.y);if(dd<bd){bd=dd;bi=i}}cur=left.splice(bi,1)[0];pts.push({x:cur.x,y:cur.y});
    if(near.has(cur)&&!(cur.shockU>G.t)){cur.shockT=.6;cur.shockU=G.t+4}if(cur!==t)hurt(cur,d*.15,sh.w,'cruiser',null,false,sh.x,sh.y)}SPL=false;
  if(pts.some(p=>inView(p.x,p.y,80))){(G.zaps=G.zaps||[]).push({pts,t:0,life:.4});if(inView(t.x,t.y,200))sfx('zap',t.x,t.y)}}
/* Prism Lance: the impact throws every nearby enemy 1,000 along the shot */
function prismBlast(t,sh,c,sn,dmg,hits){SPL=true;query(t.x,t.y,220,e=>{if(e.hp>0&&foe(e.w,sh.w)&&!hits.includes(e)&&hyp(e.x-t.x,e.y-t.y)<220){hurt(e,dmg*UT.prismBlast,sh.w,'bomber',null,false,t.x,t.y);e.kb={vx:c*2000,vy:sn*2000,t:.5};const q2=sqOf(e);q2.reformT=Math.max(q2.reformT,2.5)}});SPL=false;
  if(inView(t.x,t.y,240)){P({k:'rg',x:t.x,y:t.y,vx:0,vy:0,r:220,life:.4,t:0,col:'230,170,255'});fxFlash(t.x,t.y,240,'235,190,255',.4)}}
/* Prism Lances see through cloaks within 900: revealed units show an eye above them */
function prismReveal(msList){const now=G.t+.4;for(const s of G.ships){if(s.type!=='prism'||s.hp<=0)continue;
  query(s.x,s.y,900,e=>{if(e.cloakT>0&&foe(e.w,s.w)&&hyp(e.x-s.x,e.y-s.y)<900)e.revU=now});
  for(const m of msList)if(m.cloakT>0&&foe(m.w,s.w)&&hyp(m.x-s.x,m.y-s.y)<900+m.r)m.revU=now}}

/* v1.7 Magma Crawler flamethrower: a stream of fire across up to 600 that bursts on impact (radius 130) and sets targets burning */
const FLR=600;
function flameShot(s,u,w,t,mul){if(s.cloakT>0)s.cloakT=0;const d=hyp(t.x-s.x,t.y-s.y),a=Math.atan2(t.y-s.y,t.x-s.x);s.h=a;
  (G.flames=G.flames||[]).push({x:s.x+Math.cos(a)*u.len*.5,y:s.y+Math.sin(a)*u.len*.5,tx:t.x,ty:t.y,a,d:Math.max(40,d-u.len*.5),t:0,v:1600,w:s.w,sh:s,dmg:u.dmg*mul*(1-.75*Math.max(0,Math.min(1,(d-350)/700)))});
  if(inView(s.x,s.y,200))sfx('flame',s.x,s.y)}
function flameUpd(dt){if(!G.flames||!G.flames.length)return;G.flames=G.flames.filter(f=>{f.t+=dt;
  if(f.hit)return f.t<f.hit+.35;                                   // linger so the stream fades out instead of vanishing
  const tr=f.v*f.t;
  // embers thrown off the stream
  if(R()<.05&&inView(f.x+Math.cos(f.a)*Math.min(tr,f.d),f.y+Math.sin(f.a)*Math.min(tr,f.d),160)){const k=Math.min(1,tr/f.d)*R(),px=f.x+Math.cos(f.a)*f.d*k,py=f.y+Math.sin(f.a)*f.d*k,b=f.a+(R()-.5)*1.6,v=60+R()*140;
    P({k:'s',x:px,y:py,vx:Math.cos(b)*v,vy:Math.sin(b)*v,r:1.2,life:.3+R()*.3,t:0,col:R()<.5?'255,200,90':'255,120,40'})}
  if(tr<f.d)return true;
  f.hit=f.t;
  // impact: fire burst (area damage)
  SHOOTER=f.sh&&f.sh.hp>0?f.sh:null;SPL=true;query(f.tx,f.ty,80,e=>{if(e.hp>0&&foe(e.w,f.w)&&hyp(e.x-f.tx,e.y-f.ty)<80){hurt(e,f.dmg*(1-.4*hyp(e.x-f.tx,e.y-f.ty)/80),f.w,'cruiser',null,false,f.x,f.y)}});
  // v1.7.1: the burst also scorches enemy motherships and moon colonies it reaches
  for(const o of foeMS(f.w))if(o.hp>0&&hyp(o.x-f.tx,o.y-f.ty)<80+o.r)hurt(o,f.dmg*UT.flameMS,f.w,'cruiser',null,false,f.x,f.y);SPL=false;SHOOTER=null;
  if(inView(f.tx,f.ty,160)&&(!f.sh||!(f.sh.flT>G.t))){if(f.sh)f.sh.flT=G.t+.3;   // a steady stream needs only a few bursts a second
    if(!D3)fxFlash(f.tx,f.ty,90,'255,150,60',.2);for(let i=0;i<(D3?4:10);i++){const b=R()*TAU,v=40+R()*110;P({k:'f',x:f.tx+(R()-.5)*20,y:f.ty+(R()-.5)*20,vx:Math.cos(b)*v,vy:Math.sin(b)*v,r:10+R()*8,gr:30,life:.45+R()*.35,t:0,col:i%3?'255,130,40':'255,200,90'})}
    for(let i=0;i<(D3?1:3);i++)smoke(f.tx+(R()-.5)*40,f.ty+(R()-.5)*40,18,2.2,0,-15,.8)}
  return true})}
