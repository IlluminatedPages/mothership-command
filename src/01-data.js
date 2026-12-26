/* v1.5.1 touch helpers (defined first: the layout code runs during start-up) */
const TOUCHDEV=()=>(typeof matchMedia==='function'&&matchMedia('(pointer:coarse)').matches)||(typeof location!=='undefined'&&/[?&]touch=1/.test(location.search||''));
const VPN=document.querySelector('meta[name=viewport]'),VP0=VPN?VPN.content:'';
const $=id=>document.getElementById(id),R=Math.random,PI=Math.PI,TAU=PI*2,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),hyp=Math.hypot;
const adiff=(a,b)=>{let d=(b-a)%TAU;if(d>PI)d-=TAU;if(d<-PI)d+=TAU;return d},turn=(a,b,m)=>a+cl(adiff(a,b),-m,m);
const esc=s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const FONT='"Chakra Petch",sans-serif';
/* ================= GAME DATA ================= */
const BREL=10;   // cannon bomber reload, seconds
const U={fighter:{t:1,cost:40,time:1,sup:1,hp:58,spd:190,len:16,range:150,dmg:5,rel:.45,arc:'fwd',chase:350,names:['Fighter Wing','Swarmer'],short:['Fighter','Swarmer'],role:'Interceptor',good:'Bombers, fighters',bad:'Flak',d:'Fast. Hunts enemies near its squad.'},
  cruiser:{t:1,cost:110,time:3,sup:2,hp:170,spd:75,len:42,range:280,dmg:14,rel:2.2,arc:'side',names:['Line Cruiser','Spine Cruiser'],short:['Cruiser','Spine'],role:'Line ship',good:'Flak, cruisers',bad:'Bombers',d:'Broadside batteries. Charges volleys.'},
  flak:{t:2,cost:90,time:3,sup:2,hp:150,spd:85,len:30,range:220,dmg:5,rel:.35,arc:'all',names:['Flak Frigate','Spore Frigate'],short:['Flak','Spore'],role:'Anti-air',good:'Fighters, bombers',bad:'Cruisers',d:'Turret fire in all directions.'},
  bomber:{t:2,cost:280,time:7,sup:5,hp:140,spd:70,len:34,range:560,dmg:140,rel:BREL,arc:'fwd',cannon:true,names:['Cannon Bomber','Lancer'],short:['Bomber','Lancer'],role:'Line cannon',good:'Packed formations, cruisers, flagship',bad:'Fighters',d:`Fires a long cannon down its line of sight every ${BREL} s. Destroys every enemy ship on that line; damages motherships and colonies.`},
  flag:{t:3,cost:600,time:20,sup:10,hp:2600,spd:52,len:74,range:400,dmg:60,rel:2,arc:'side',names:['Flagship','Hive Throne'],short:['Flagship','Throne'],role:'Command',good:'Everything at range',bad:'Bombers',d:'Your one command ship, a second mothership in the field. Takes 40% less damage, the toughest unit in the game. Repairs friendly ships within 520 (14 hull/s) and itself (25 hull/s out of combat, 6 in combat). Each broadside also fires at up to 3 more enemies in range for half damage. Its squad deals +35% damage and recovers morale faster. One per world; if it is destroyed you can build another.'}};
const UORD=['fighter','cruiser','flak','bomber','flag'];
const FLAG={r:520,heal:14,self:25,selfC:6,dr:.6,extra:3,xr:.5};
const MULT={fighter:{fighter:1,bomber:2.2,cruiser:.42,flak:.45,flag:.26,ms:.3},cruiser:{fighter:.62,bomber:.8,cruiser:1,flak:1.3,flag:1,ms:1},
  flak:{fighter:3,bomber:3,cruiser:.35,flak:.4,flag:.3,ms:.3},bomber:{fighter:1,bomber:1,cruiser:1,flak:1,flag:1,ms:1},
  flag:{fighter:.8,bomber:1,cruiser:1.15,flak:1.3,flag:1,ms:1},ms:{fighter:.8,bomber:1,cruiser:1,flak:1,flag:1,ms:1}};
const FORMS={line:{n:'Line',k:'Z',spd:1,min:1,d:'Full broadside forward and the biggest volley. Takes +30% damage on its flanks. Beats Spearhead, loses to Pincer.'},
  spear:{n:'Spearhead',s:'Spear',k:'X',spd:1.35,min:1,d:'Fastest; cruisers fire bow guns; +30% damage for 5 s after contact. Takes +30% from a Line it faces. Beats Pincer, loses to Line.'},
  pincer:{n:'Pincer',k:'C',spd:1,min:4,d:'+25% damage to enemies caught between its wings. Thin centre takes +25% from the front. Beats Line, loses to Spearhead. Needs 4 line ships.'},
  square:{n:'Square',k:'V',spd:.7,min:4,d:'Halves damage from fighters, no weak side. 30% slower, volley capped at 50%. Needs 4 line ships.'},
  testudo:{n:'Testudo',k:'T',spd:.55,min:6,d:'A solid block of full rows and columns. Takes 20% less damage; only the outer ranks fire, so it deals 40% less. 45% slower, volley capped at 50%. Strong against a Spearhead charge; a cannon bomber\'s shot cuts through it. Needs 6 ships.'}};
/* v1.8 race balance, tuned with full AI-vs-AI matches (motherships and economy included): def = share of damage its ships take, atk = damage it deals */
const RB={Terra:{def:.8,atk:.87},Arida:{def:.92,atk:1},Acidus:{def:1,atk:1.06},Gemma:{def:1,atk:1.26},Electrum:{def:1,atk:1.12},Vulcania:{def:1,atk:.99},Procella:{def:1,atk:1.21},Gelida:{def:1,atk:1.07}};
const COUNTER={line:'pincer',pincer:'spear',spear:'line',square:'line',testudo:'pincer'},REFORM=3,COH=.7;
const FK=['line','spear','pincer','square','testudo'],SQN=['Alpha','Bravo','Charlie'];
const AB={volley:{n:'Volley',k:'Q',cd:0,d:'Hold fire to charge broadsides, then fire one volley.'},rally:{n:'Rally',k:'W',cd:45,d:'Morale to 100 and repair 25% hull over 3 s.'},
  burn:{n:'Burn',k:'E',cd:25,d:'+80% speed for 5 s.'},brace:{n:'Brace',k:'R',cd:30,d:'Half damage for 6 s, but the squad holds position.'}};
const AK=['volley','rally','burn','brace'];
const WP=[{name:'Terra',col:'#8fd3ff',style:0,ptype:'terran',pdesc:'Oceans, continents and city lights'},{name:'Arida',col:'#7ff0c0',style:0,ptype:'desert',pdesc:'Rust deserts, canyons and polar ice'},
  {name:'Acidus',col:'#b6ff3b',style:1,ptype:'toxic',pdesc:'Glowing acid seas under sulphur clouds'},{name:'Gemma',col:'#ff5ad1',style:1,ptype:'crystal',pdesc:'Crystal crust split by luminous fissures'},
  {name:'Electrum',col:'#ffa040',style:1,ptype:'gas',pdesc:'Amber gas giant with rings and storms'},{name:'Vulcania',col:'#ff6b5e',style:1,ptype:'lava',pdesc:'Black basalt crust over rivers of magma'},
  {name:'Procella',col:'#ffe14d',style:1,ptype:'gas2',pdesc:'Banded golden giant with a great storm'},{name:'Gelida',col:'#b9a0ff',style:1,ptype:'ice',pdesc:'Frozen violet world with deep blue rifts'}];
const MS={hp:5400,r:95,spd:95,rep:620,heal:16,mr:500,mrel:1.6,mdmg:28,cr:950,cdmg:60,crel:2.6,shR:700,shT:30,shCd:90,clR:700,clT:60,clCd:150};
const TIERS=[null,null,{cost:300,time:15},{cost:600,time:25}];
const PERS={Rusher:{atk:5,first:50,mix:{fighter:.4,cruiser:.45,bomber:.12},tierAt:[0,0,110,270],mines:1},
  Turtle:{atk:10,first:110,mix:{fighter:.15,cruiser:.5,flak:.25,bomber:.14},tierAt:[0,0,80,225],mines:1},
  Raider:{atk:6,first:70,mix:{fighter:.5,cruiser:.35,bomber:.1},tierAt:[0,0,95,270],mines:2,raid:1},
  Expander:{atk:8,first:85,mix:{fighter:.2,cruiser:.5,flak:.15,bomber:.12},tierAt:[0,0,48,150],mines:2}};
const DIFF={Easy:{inc:.75,skill:0},Normal:{inc:1,skill:1},Hard:{inc:1.3,skill:2}};
const HOME=10,HOMEMIN=7,HOMELATE=14,LATEAT=480,DEPLETE=360,MINE=5,MR=280,SUPMAX=500,SUPTOTAL=2400,SUPBASE=80,SUPMINE=25,SUPTIER=70,AURUMCOL=80,MRES=4500,ARES=14000,BOUNTY=.3,PLUNDER=200,ESC=480,RICH=4,MNAMES=['Fortuna','Victoria','Concordia','Constantia','Prudentia','Fides','Spes','Pax','Gloria'];
const HG={r:1100,dr:.7};   // home guard: radius around the home planet, share of damage taken
const HOMEMINE=[150,950];   // two-world battles: distance of each home mine towards the centre, and to the side
const SKINS={Aegis:{hull:[196,206,218],dark:[64,76,92],light:[246,249,252],trim:[44,62,86],eng:[150,225,255],d:'Polished white armour with deep-blue trim.'},
  Vanguard:{hull:[112,122,134],dark:[34,40,48],light:[180,190,201],trim:[196,69,47],eng:[255,176,112],d:'Gunmetal plating with crimson battle stripes.'},
  Obsidian:{hull:[48,53,62],dark:[12,14,19],light:[104,112,124],trim:[41,240,255],eng:[60,240,255],d:'Black stealth hull with neon-cyan lines.'},
  Solar:{hull:[176,138,74],dark:[74,54,24],light:[244,218,156],trim:[255,243,214],eng:[255,210,127],d:'Bronze and gold ceremonial fleet.'},
  Spectre:{hull:[222,224,230],dark:[110,116,128],light:[255,255,255],trim:[255,79,216],eng:[205,160,255],d:'Matte white with magenta energy lines.'}};
const SECTORS={'Orion Drift':{neb:[[58,40,130],[30,95,170],[170,60,140]],dust:[10,8,22],sun:[210,228,255],sx:.82,sy:.18,d:'Blue and violet star nursery.'},
  'Crimson Rift':{neb:[[120,22,40],[190,80,30],[70,20,80]],dust:[16,6,6],sun:[255,214,170],sx:.15,sy:.2,d:'A torn red nebula lit by a dying sun.'},
  'Verdant Veil':{neb:[[16,90,90],[30,130,90],[40,60,140]],dust:[4,14,12],sun:[210,255,232],sx:.78,sy:.8,d:'Teal gas clouds around a young star.'},
  'Void Deep':{neb:[[22,30,60],[34,44,80],[44,26,60]],dust:[4,4,8],sun:[255,255,255],sx:.2,sy:.78,d:'Dark open space, far from any nebula.'}};
const QUAL={High:{sk:5,pcap:2600,ps:300,phz:12,dust:90,glow:1},Medium:{sk:4,pcap:1500,ps:230,phz:8,dust:60,glow:1},Low:{sk:3,pcap:700,ps:160,phz:5,dust:25,glow:0}};
const CBPAL=['#56b4e9','#e69f00','#f0e442','#cc79a7','#009e73','#f5f5f5','#d55e00','#9a8cff'];
const SET={calm:typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches,cb:false,music:45,sfx:65,speed:1,claim:25,diff:'Normal',edge:true,skin:'Aegis',sector:'Orion Drift',qual:'High',race:'Terra',fog:false,events:'Calm',bat:false,view:'3D'};
const TDEV=TOUCHDEV();if(TDEV)SET.qual='Medium';   // v1.8: phones and tablets start on Medium to run cooler
// v1.2: stored data is validated key by key (no prototype keys, no unexpected types or values)
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
function loadJSON(k){try{const v=JSON.parse(localStorage.getItem(k)||'{}');return v&&typeof v==='object'&&!Array.isArray(v)?v:{}}catch(e){return{}}}
{const v=loadJSON('lob-set'),num=(k,lo,hi)=>{if(own(v,k)&&typeof v[k]==='number'&&isFinite(v[k]))SET[k]=Math.min(hi,Math.max(lo,v[k]))},str=(k,ok)=>{if(own(v,k)&&typeof v[k]==='string'&&ok.includes(v[k]))SET[k]=v[k]},bool=k=>{if(own(v,k)&&typeof v[k]==='boolean')SET[k]=v[k]};
  num('music',0,100);num('sfx',0,100);num('speed',.5,2);num('claim',5,120);bool('edge');bool('fog');bool('cb');bool('calm');bool('bat');
  str('diff',['Easy','Normal','Hard']);str('skin',['Aegis','Vanguard','Obsidian','Solar','Spectre']);str('sector',['Orion Drift','Crimson Rift','Verdant Veil','Void Deep']);str('qual',['High','Medium','Low']);str('events',['Off','Calm','Chaos']);str('view',['3D','2D']);
  str('race',['Terra','Arida','Acidus','Gemma','Electrum','Vulcania','Procella','Gelida'])}
if(TDEV&&own(loadJSON('lob-set'),'qual')&&!own(loadJSON('lob-set'),'bat')&&SET.qual==='High')SET.qual='Medium';   // settings saved before v1.8 kept the old High default; High can be chosen again
if(!SKINS[SET.skin])SET.skin='Aegis';if(!SECTORS[SET.sector])SET.sector='Orion Drift';if(!QUAL[SET.qual])SET.qual='High';
{const m=/[?&]view=(2d|3d)/i.exec(location.search||'');if(m)SET.view=m[1].toUpperCase()}
const saveSet=()=>{try{localStorage.setItem('lob-set',JSON.stringify(SET))}catch(e){}};
let G=null,VW=1,VH=1,DPR=1,time=0,uiT=0,aiT=0,nid=1,last=performance.now(),ffaN=4,sigC='',sigB='',gest=null,mouse=null,lastKey={k:null,t:0};
const Q=()=>QUAL[SET.bat?'Low':G&&G.perfLow?(SET.qual==='High'?'Medium':'Low'):SET.qual];

/* ================= COMMAND RATING ================= */
const RANKS=[[0,'Cadet'],[1000,'Ensign'],[1100,'Lieutenant'],[1200,'Commander'],[1325,'Captain'],[1450,'Commodore'],[1575,'Rear Admiral'],[1700,'Admiral'],[1850,'Fleet Admiral']];
const rankIdx=r=>{let i=0;RANKS.forEach(([t],k)=>{if(r>=t)i=k});return i};
const AIR={Easy:1000,Normal:1300,Hard:1600};
const MODEN={'1v1':'1v1','2v2':'2v2',ffa:'All Worlds at War',custom:'Custom'};
const PROF={rating:1000,games:0,wins:0,losses:0,best:{},hist:[]};
{const v=loadJSON('mc-profile'),int=(x,lo,hi,d)=>typeof x==='number'&&isFinite(x)?Math.round(Math.min(hi,Math.max(lo,x))):d;
  PROF.rating=int(v.rating,0,4000,1000);PROF.games=int(v.games,0,1e6,0);PROF.wins=int(v.wins,0,1e6,0);PROF.losses=int(v.losses,0,1e6,0);
  if(v.best&&typeof v.best==='object')for(const m of['1v1','2v2','ffa','custom'])for(const d of['Easy','Normal','Hard']){const g=v.best[m+'|'+d];if(['S','A','B','C'].includes(g))PROF.best[m+'|'+d]=g}
  if(Array.isArray(v.hist))PROF.hist=v.hist.slice(0,20).filter(h=>h&&typeof h==='object').map(h=>({m:['1v1','2v2','ffa','custom'].includes(h.m)?h.m:'1v1',n:int(h.n,2,8,4),d:['Easy','Normal','Hard'].includes(h.d)?h.d:'Normal',r:['Victory','Defeat','Abandoned'].includes(h.r)?h.r:'Defeat',g:['S','A','B','C','–'].includes(h.g)?h.g:'–',dl:int(h.dl,-500,500,0),t:int(h.t,0,1e5,0)}))}
const saveProf=()=>{try{localStorage.setItem('mc-profile',JSON.stringify(PROF))}catch(e){}};
const GORD={S:4,A:3,B:2,C:1};

const COL={cost:250,time:20,hp:900,yield:5,sup:15,range:300,dmg:5,rel:.8,r:60,regen:3},MSREGEN=12,MSREGENDELAY=4,CALM=800;

const WAVE={Rusher:55,Raider:65,Expander:80,Turtle:100},WAVEDIFF={Easy:1.5,Normal:1,Hard:.7};

const RACES={Terra:{t:'Terran Armada',d:'Armoured battleships in polished plate. Your hangar paint scheme applies.',ms:'Bastion carrier: armoured hex citadel inside a rotating hangar ring.',names:['Fighter Wing','Line Cruiser','Flak Frigate','Cannon Bomber','Flagship']},
  Arida:{t:'Arid Dominion',d:'Sandstone and bronze warships under turquoise-inlaid sun-sails.',ms:'Sun Ziggurat: a stepped pyramid crowned by a captive sun, circled by obelisks and drifting sand.',names:['Dune Skiff','Obelisk','Sandscreen','Sun Cannon','Pharos'],pal:{hull:[214,178,120],dark:[92,62,36],light:[255,238,200],trim:[64,210,184],eng:[255,196,120]}},
  Acidus:{t:'Acid Swarm',d:'Grown, not built: living hulls with glowing acid veins.',ms:'Brood Hive: a pulsing bio-mass ringed by thorned tendrils that weeps acid.',names:['Swarmer','Spine Cruiser','Spore Frigate','Lancer','Hive Throne']},
  Gemma:{t:'Prism Concord',d:'Faceted living crystal with a prismatic heart.',ms:'Prism Heart: a crystal cluster with orbiting shards that throw rainbow glints.',names:['Shard','Crystal Cruiser','Facet Ward','Refractor','Diadem'],pal:{hull:[236,140,214],dark:[58,18,66],light:[255,226,250],trim:[130,236,255],eng:[255,130,230]}},
  Electrum:{t:'Coilworks',d:'Chrome and brass hulls wound with copper coils that crackle with arcs.',ms:'Tesla Citadel: a chrome dynamo inside a coil ring, lightning leaping between its nodes.',names:['Spark','Coil Cruiser','Arc Screen','Railcaster','Tesla Throne'],pal:{hull:[206,190,156],dark:[64,52,36],light:[255,248,226],trim:[255,150,60],eng:[255,206,130]}},
  Vulcania:{t:'Forgeborn',d:'Basalt slabs split by rivers of magma.',ms:'Caldera Forge: a volcanic rock with a molten core, shedding embers and orbited by burning boulders.',names:['Ember','Slagbreaker','Cinder Ward','Eruptor','Caldera'],pal:{hull:[78,68,64],dark:[20,16,15],light:[150,128,116],trim:[255,110,40],eng:[255,130,60]}},
  Procella:{t:'Stormwing',d:'Storm-slate crescents striped with lightning chevrons.',ms:'Eye of the Storm: a turbine fortress in a spinning hurricane wall lit by lightning.',names:['Gale','Thunderhead','Squall','Bolt Cannon','Eye of the Storm'],pal:{hull:[124,138,156],dark:[30,36,50],light:[222,234,248],trim:[255,225,77],eng:[200,232,255]}},
  Gelida:{t:'Gelid Throne',d:'Jagged glacier ice around a violet frost core.',ms:'Winter Crown: a faceted ice citadel in a crown of spikes, trailing snow and frost.',names:['Frost Dart','Floe','Hailguard','Icelance','Winter Crown'],pal:{hull:[196,228,250],dark:[34,64,112],light:[255,255,255],trim:[185,160,255],eng:[196,232,255]}}};
if(!RACES[SET.race])SET.race='Terra';
const RSHORT={"Terra": ["Fighter", "Cruiser", "Flak", "Bomber", "Flagship"], "Arida": ["Skiff", "Obelisk", "Sandscreen", "Sun Cannon", "Pharos"], "Acidus": ["Swarmer", "Spine", "Spore", "Lancer", "Throne"], "Gemma": ["Shard", "Crystal", "Facet Ward", "Refractor", "Diadem"], "Electrum": ["Spark", "Coil", "Arc Screen", "Railcaster", "Tesla"], "Vulcania": ["Ember", "Slagbreaker", "Cinder", "Eruptor", "Caldera"], "Procella": ["Gale", "Thunderhead", "Squall", "Bolt Cannon", "Storm Eye"], "Gelida": ["Frost Dart", "Floe", "Hailguard", "Icelance", "Crown"]};
const uShort=(w,k)=>U[k].uniq||k==='drone'?U[k].short[0]:RSHORT[w.race]?RSHORT[w.race][UORD.indexOf(k)]:U[k].short[0];
const uName=(w,k)=>U[k].uniq||k==='drone'?U[k].names[0]:RACES[w.race]?RACES[w.race].names[UORD.indexOf(k)]:U[k].names[0];

/* ================= v1.3: race traits and unique Tier 3 units ================= */
/* v1.8.2 ability numbers for unique units and superweapons, tuned with equal-supply battles; the descriptions below read them */
const UT={bulHeal:32,sporeCd:36,sporeDmg:17,stormCd:30,surgeCd:30,wallCd:36,wallLife:35,sentry:5,drones:23,droneCd:20,flameMS:1,lava0:25,lavaMax:200,burn:3,prismBlast:.3,
  swShell:220,swWarp:110,swDrones:24,swAcid:40,swBeam:200,swEmp:5,swMeteor:330,swStorm:40,swFreeze:100};
const UQ={
 bulwark:{race:'Terra',base:'flag',mt:'cruiser',t:3,cost:340,time:12,sup:6,hp:1250,spd:42,len:66,range:300,dmg:26,rel:1.2,arc:'all',n:'Bulwark',role:'Support',good:'Long fights',bad:'Focused fire',d:`Heals friendly ships within 360 (${UT.bulHeal} hull/s), shields them (10% less damage) and gives them +12% damage. Takes half damage itself. Every hit bursts onto enemies within 140 of the target for 45% damage.`},
 spore:{race:'Acidus',base:'flag',mt:'cruiser',t:3,cost:320,time:11,sup:6,hp:900,spd:55,len:62,range:260,dmg:25,rel:1.2,arc:'all',n:'Spore Carrier',role:'Area denial',good:'Packed or slow enemies',bad:'Ranged fire',d:`Every ${UT.sporeCd} s, sprays a bright red gas line up to 1,600 long toward the enemy (10 s): enemies in it are 30% slower and take ${UT.sporeDmg} damage/s.`},
 prism:{race:'Gemma',base:'bomber',mt:'bomber',t:3,cost:340,time:11,sup:6,hp:620,spd:60,len:56,range:680,dmg:145,rel:9,arc:'fwd',beam:true,n:'Prism Lance',role:'Gamma beam',good:'Lines of ships',bad:'Fighters',d:`After a 0.9 s wind-up, fires a wide purple gamma beam that deals heavy damage to every enemy on its line and hurls them back about 1,000, breaking their formation. The impact also blasts every enemy within 220 for ${Math.round(UT.prismBlast*100)}% damage and throws all of them about 1,000 along the shot. Motherships are not moved. Sees through cloaks within 900 (revealed ships show an eye). 9 s reload.`},
 dynamo:{race:'Electrum',base:'flag',mt:'cruiser',t:3,cost:320,time:11,sup:6,hp:880,spd:60,len:62,range:320,dmg:32,rel:3,arc:'all',n:'Dynamo',role:'Speed surge',good:'Assaults, escapes',bad:'Flak screens',d:`Fires a heavy bolt every 3 s that chains lightning to every enemy within 240 and through the target's squad (within 600) for 15% damage; ships within 240 are shocked to one-fifth speed for 0.6 s (a ship can be shocked again after 4 s). Every ${UT.surgeCd} s near combat, also surges friendly ships within 600 to +100% speed for 10 s.`},
 magma:{race:'Vulcania',base:'cruiser',mt:'cruiser',t:3,cost:300,time:10,sup:6,hp:800,spd:62,len:58,range:600,dmg:5,rel:.2,arc:'all',chase:700,n:'Magma Crawler',role:'Flamethrower',good:'Packed fleets',bad:'Spread fleets',d:'Fires a flamethrower: a stream of fire reaching 600 that bursts on impact, damaging every enemy within 80 (strongest within 350), including motherships and colonies. Leaves a lava trail for 20 s that heals your ships and burns enemies, with damage growing every second they stay. Melts ice walls. Never harms allies.'},
 tempest:{race:'Procella',base:'flag',mt:'cruiser',t:3,cost:320,time:11,sup:6,hp:900,spd:62,len:62,range:280,dmg:21,rel:1.1,arc:'all',n:'Tempest',role:'Jammer',good:'Breaking volleys',bad:'Spread-out fleets',d:`Every ${UT.stormCd} s, raises a storm (radius 550, 8 s) on nearby enemies: they are 20% slower, have 15% less range, deal 45% less damage and lose 3% of their hull every second.`},
 glacier:{race:'Gelida',base:'flag',mt:'cruiser',t:3,cost:300,time:10,sup:6,hp:840,spd:48,len:62,range:280,dmg:17,rel:1.1,arc:'all',n:'Glacier Wright',role:'Ice walls',good:'Cannon and missile fire',bad:'Flanking',d:`Every ${UT.wallCd} s, raises an ice wall (${UT.wallLife} s, no limit) between itself and the enemy. Walls block enemy cannon shots, beams and missiles and enemy ships must go around them; your own and allied ships pass through and fire through freely. Each wall has an icicle sentry that rapid-fires frost bolts at enemies within 1,050 (${UT.sentry} damage, brief chill).`},
 dronem:{race:'Arida',base:'flag',mt:'cruiser',t:3,cost:300,time:10,sup:6,hp:900,spd:55,len:64,range:260,dmg:19,rel:1.2,arc:'all',n:'Drone Mother',role:'Swarm',good:'Cruisers, bombers',bad:'Flak',d:`Every ${UT.droneCd} s in combat, launches ${UT.drones} drones that live 30 s.`}};
for(const k in UQ){const q=UQ[k];U[k]={...q,len:Math.round(q.len*1.4),uniq:true,names:[q.n,q.n],short:[q.n,q.n]}}
U.drone={t:1,cost:0,time:0,sup:0,hp:42,spd:200,len:13,range:120,dmg:2.6,rel:.5,arc:'fwd',chase:900,hidden:true,base:'fighter',mt:'fighter',names:['Drone','Drone'],short:['Drone','Drone'],role:'Swarm',good:'',bad:'',d:'Short-lived attack drone.'};
// damage table rows/columns for new types mirror their base class
for(const k of[...Object.keys(UQ),'drone']){const b=U[k].mt;MULT[k]={...MULT[b]};for(const r in MULT)if(MULT[r][k]==null)MULT[r][k]=MULT[r][b]}
const RUNIQ={};for(const k in UQ)RUNIQ[UQ[k].race]=k;
const unitsFor=w=>[...UORD,RUNIQ[w.race]];
const costOf=(w,k)=>Math.round(U[k].cost*(w&&w.rb&&w.rb.cost?.9:1)*(w&&w.race==='Acidus'?.93:1)*(w&&w.race==='Arida'&&k==='fighter'?.9:1));
const KP={fighter:1,drone:1,flak:2,cruiser:3,bomber:3,flag:12};const kpOf=t=>KP[t]||5;
const RANKS_V=[0,3,8,15,25,40],CALLS=['Resolute','Halcyon','Vigil','Tempest','Corsair','Lodestar','Valiant','Nightjar','Aurora','Bastion','Sable','Kestrel','Meridian','Ardent','Paragon','Rook'];
const RTRAIT={Terra:'The toughest hulls in the game. Ships that are not moving deal +15% damage and get +10% range.',Acidus:'Hits leave acid: 2 damage/s for 4 s.',Gemma:'Reflects 18% of damage taken back at the attacker.',Electrum:'20% of hits chain to a nearby enemy for half damage.',Vulcania:'Ships burst on death, damaging enemies within 90 (11% of their hull); a mothership burst deals 300 within 250. Allies are never hurt.',Procella:'Ships are 20% faster.',Gelida:'Hits slow the target by 20% for 2 s.',Arida:'Shipyards build twice as fast, fighters cost 10% less and drones deal 25% more damage. Drones never affect morale.'};
// the balance numbers are written into each trait from RB, so the text always matches the game
for(const k in RB){const{def,atk}=RB[k],pc=v=>Math.round(Math.abs(v)*100),a=[];if(def<1)a.push(`ships take ${pc(1-def)}% less damage`);if(atk!==1)a.push(`deal ${pc(atk-1)}% ${atk>1?'more':'less'} damage`);if(a.length){const s=a.join(' and ');RTRAIT[k]+=' '+(def<1?'Its '+s:'Its ships '+s)+'.'}}

const LORE={
 Terra:{l:'Humanity rebuilt its navy from the archives of the age of sail. Terran captains still drill the old disciplines: hold the line, wait for the order, fire as one. Their ships are armoured slabs of polished plate, built to take a beating and keep their place in the line.',w:'Terra has the largest population in the Expanse and the most to lose. Without aurite, ten billion people are trapped around one tired star.'},
 Arida:{l:'A desert world of red dunes and buried cities, ruled by merchant-dynasties who worship the sun. Their ships are sandstone and bronze, rigged with turquoise sun-sails, and they build fast and cheap: a caravan fleet, never a single grand ship.',w:'The Dominion\'s records claim Aurum was first charted by Aridan caravans. They call the war a recovery of stolen property.'},
 Acidus:{l:'There are no shipyards on Acidus. Its fleets are grown in acid seas by a hive mind the other worlds have never spoken to. The hulls are alive, veined with corrosive fluid, and they bleed acid into anything they wound.',w:'No one knows what the Swarm wants. It began moving on Aurum the day the survey was published, as if it had been listening.'},
 Gemma:{l:'The Prism Concord are living crystal, beings of facet and light who speak in colour. Their ships are grown from gemstone and focus starlight into beams that cut through whole lines of ships.',w:'Aurite resonates at the exact frequency of the Concord\'s oldest song. Without it, their choirs fall silent, and to the Concord that silence is death.'},
 Electrum:{l:'A storm-lashed metal world run by engineering guilds. Electrum treats war as an industry: copper coils, chrome hulls and reactors that hum with stored lightning. Its fleets move in surges, fast and coordinated.',w:'Every reactor on Electrum burns aurite. The guilds have priced the war down to the last tonne, and they expect a profit.'},
 Vulcania:{l:'The forge clans of Vulcania live on the slopes of their volcanoes and take their oaths in fire. Their basalt ships are split by rivers of magma, and a dying Vulcanian ship takes its killers with it.',w:'To the clans this is the last great forging. A world that cannot win Aurum does not deserve to keep its fire.'},
 Procella:{l:'Procella is a world of endless hurricanes, and its people are nomads who ride the storms. Their crescent-bladed ships are the fastest in the Expanse, built for raids and for vanishing into the weather.',w:'The Stormwing have always lived on what they could take. With Aurum failing, every world has become a target, and the raiders intend to strike first.'},
 Gelida:{l:'An ancient ice monarchy around a dimming star. The Gelid Throne is patient beyond any other race: its ships are carved glacier, and its fleets slow the enemy to a crawl before they strike.',w:'Gelida\'s star is dying. Aurite is the only thing that keeps its people warm, and the Throne has waited centuries for this war.'}};

// v1.4.1: ships fly twice as fast
for(const k in U)U[k].spd*=3; // v1.4.1 ×2, v1.5 ×1.5 more

/* v1.4.1 custom battles: slot 0 is the player; team null = solo */
const CUSTOM={slots:[{race:SET.race,team:0},{race:'Acidus',team:1}]};
{const v=loadJSON('mc-custom');if(Array.isArray(v.slots)&&v.slots.length>=2&&v.slots.length<=8){const names=WP.map(p=>p.name),seen=new Set(),ok=[];for(const c of v.slots){if(!c||typeof c!=='object'||!names.includes(c.race)||seen.has(c.race))continue;const t=c.team===null||[0,1,2,3].includes(c.team)?c.team:null;seen.add(c.race);ok.push({race:c.race,team:t})}if(ok.length>=2)CUSTOM.slots=ok}}
const saveCustom=()=>{try{localStorage.setItem('mc-custom',JSON.stringify(CUSTOM))}catch(e){}};
