const $=id=>document.getElementById(id),R=Math.random,PI=Math.PI,TAU=PI*2,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),hyp=Math.hypot;
const adiff=(a,b)=>{let d=(b-a)%TAU;if(d>PI)d-=TAU;if(d<-PI)d+=TAU;return d},turn=(a,b,m)=>a+cl(adiff(a,b),-m,m);
const esc=s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const FONT='"Chakra Petch",sans-serif';
/* ================= GAME DATA ================= */
const U={fighter:{t:1,cost:40,time:1,sup:1,hp:45,spd:190,len:16,range:150,dmg:4,rel:.45,arc:'fwd',chase:350,names:['Fighter Wing','Swarmer'],short:['Fighter','Swarmer'],role:'Interceptor',good:'Bombers, fighters',bad:'Flak',d:'Fast. Hunts enemies near its squad.'},
  cruiser:{t:1,cost:110,time:3,sup:2,hp:160,spd:75,len:42,range:280,dmg:14,rel:2.2,arc:'side',names:['Line Cruiser','Spine Cruiser'],short:['Cruiser','Spine'],role:'Line ship',good:'Flak, cruisers',bad:'Bombers',d:'Broadside batteries. Charges volleys.'},
  flak:{t:2,cost:90,time:3,sup:2,hp:130,spd:85,len:30,range:220,dmg:5,rel:.35,arc:'all',names:['Flak Frigate','Spore Frigate'],short:['Flak','Spore'],role:'Anti-air',good:'Fighters, bombers',bad:'Cruisers',d:'Turret fire in all directions.'},
  bomber:{t:2,cost:120,time:4,sup:2,hp:110,spd:95,len:28,range:110,dmg:45,rel:3.2,arc:'fwd',chase:550,names:['Bomber','Lancer'],short:['Bomber','Lancer'],role:'Strike',good:'Cruisers, flagship, mothership',bad:'Fighters, flak',d:'Plasma torpedoes for big ships.'},
  flag:{t:3,cost:380,time:10,sup:6,hp:520,spd:52,len:74,range:330,dmg:28,rel:2.6,arc:'side',names:['Flagship','Hive Throne'],short:['Flagship','Throne'],role:'Command',good:'Everything at range',bad:'Bombers',d:'+25% squad damage and morale recovery. One per world.'}};
const UORD=['fighter','cruiser','flak','bomber','flag'];
const MULT={fighter:{fighter:1,bomber:2.5,cruiser:.6,flak:.5,flag:.4,ms:.4},cruiser:{fighter:.5,bomber:.8,cruiser:1,flak:1.3,flag:1,ms:1},
  flak:{fighter:3,bomber:3,cruiser:.35,flak:.4,flag:.3,ms:.3},bomber:{fighter:.3,bomber:.5,cruiser:1.6,flak:1.5,flag:1.6,ms:1.6},
  flag:{fighter:.6,bomber:.8,cruiser:1.1,flak:1.3,flag:1,ms:1},ms:{fighter:.8,bomber:1,cruiser:1,flak:1,flag:1,ms:1}};
const FORMS={line:{n:'Line',k:'Z',spd:1,min:1,d:'Full broadside forward and the biggest volley. Takes +30% damage on its flanks. Beats Spearhead, loses to Pincer.'},
  spear:{n:'Spearhead',k:'X',spd:1.35,min:1,d:'Fastest; cruisers fire bow guns; +30% damage for 5 s after contact. Takes +30% from a Line it faces. Beats Pincer, loses to Line.'},
  pincer:{n:'Pincer',k:'C',spd:1,min:4,d:'+25% damage to enemies caught between its wings. Thin centre takes +25% from the front. Beats Line, loses to Spearhead. Needs 4 line ships.'},
  square:{n:'Square',k:'V',spd:.7,min:4,d:'Halves damage from fighters and bombers, no weak side. 30% slower, volley capped at 50%. Needs 4 line ships.'}};
const COUNTER={line:'pincer',pincer:'spear',spear:'line',square:'line'},REFORM=3,COH=.7;
const FK=['line','spear','pincer','square'],SQN=['Alpha','Bravo','Charlie'];
const AB={volley:{n:'Volley',k:'Q',cd:0,d:'Hold fire to charge broadsides, then fire one volley.'},rally:{n:'Rally',k:'W',cd:45,d:'Morale to 100 and repair 25% hull over 3 s.'},
  burn:{n:'Burn',k:'E',cd:25,d:'+80% speed for 5 s.'},brace:{n:'Brace',k:'R',cd:30,d:'Half damage for 6 s, but the squad holds position.'}};
const AK=['volley','rally','burn','brace'];
const WP=[{name:'Terra',col:'#8fd3ff',style:0,ptype:'terran',pdesc:'Oceans, continents and city lights'},{name:'Arida',col:'#7ff0c0',style:0,ptype:'desert',pdesc:'Rust deserts, canyons and polar ice'},
  {name:'Acidus',col:'#b6ff3b',style:1,ptype:'toxic',pdesc:'Glowing acid seas under sulphur clouds'},{name:'Gemma',col:'#ff5ad1',style:1,ptype:'crystal',pdesc:'Crystal crust split by luminous fissures'},
  {name:'Electrum',col:'#ffa040',style:1,ptype:'gas',pdesc:'Amber gas giant with rings and storms'},{name:'Vulcania',col:'#ff6b5e',style:1,ptype:'lava',pdesc:'Black basalt crust over rivers of magma'},
  {name:'Procella',col:'#ffe14d',style:1,ptype:'gas2',pdesc:'Banded golden giant with a great storm'},{name:'Gelida',col:'#b9a0ff',style:1,ptype:'ice',pdesc:'Frozen violet world with deep blue rifts'}];
const MS={hp:2000,r:95,spd:42,rep:320,heal:5,mr:500,mrel:1.6,mdmg:18};
const TIERS=[null,null,{cost:400,time:20},{cost:700,time:30}];
const PERS={Rusher:{atk:5,first:60,mix:{fighter:.35,cruiser:.35,bomber:.3},tierAt:[0,0,140,9e9],mines:1},
  Turtle:{atk:12,first:150,mix:{fighter:.15,cruiser:.5,flak:.3,bomber:.05},tierAt:[0,0,100,300],mines:1},
  Raider:{atk:7,first:90,mix:{fighter:.4,cruiser:.25,bomber:.35},tierAt:[0,0,120,9e9],mines:2,raid:1},
  Expander:{atk:9,first:110,mix:{fighter:.2,cruiser:.5,flak:.15,bomber:.15},tierAt:[0,0,60,200],mines:2}};
const DIFF={Easy:{inc:.75,skill:0},Normal:{inc:1,skill:1},Hard:{inc:1.3,skill:2}};
const HOME=10,HOMEMIN=5,DEPLETE=360,MINE=5,MR=280,SUPMAX=200,SUPBASE=60,SUPMINE=12,SUPTIER=30,BOUNTY=.3,PLUNDER=200,ESC=480,RICH=4,MNAMES=['Rho','Tau','Sigma','Kappa','Iota','Zeta','Theta','Lambda','Omicron'];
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
const SET={music:50,sfx:70,speed:1,claim:25,diff:'Normal',edge:true,skin:'Aegis',sector:'Orion Drift',qual:'High'};
try{Object.assign(SET,JSON.parse(localStorage.getItem('lob-set')||'{}'))}catch(e){}
if(!SKINS[SET.skin])SET.skin='Aegis';if(!SECTORS[SET.sector])SET.sector='Orion Drift';if(!QUAL[SET.qual])SET.qual='High';
const saveSet=()=>{try{localStorage.setItem('lob-set',JSON.stringify(SET))}catch(e){}};
let G=null,VW=1,VH=1,DPR=1,time=0,uiT=0,aiT=0,nid=1,last=performance.now(),ffaN=4,sigC='',sigB='',gest=null,mouse=null,lastKey={k:null,t:0};
const Q=()=>QUAL[SET.qual];

/* ================= COMMAND RATING ================= */
const RANKS=[[0,'Cadet'],[1000,'Ensign'],[1100,'Lieutenant'],[1200,'Commander'],[1325,'Captain'],[1450,'Commodore'],[1575,'Rear Admiral'],[1700,'Admiral'],[1850,'Fleet Admiral']];
const rankIdx=r=>{let i=0;RANKS.forEach(([t],k)=>{if(r>=t)i=k});return i};
const AIR={Easy:1000,Normal:1300,Hard:1600};
const MODEN={'1v1':'1v1','2v2':'2v2',ffa:'All Worlds at War'};
const PROF={rating:1000,games:0,wins:0,losses:0,best:{},hist:[]};
try{Object.assign(PROF,JSON.parse(localStorage.getItem('mc-profile')||'{}'))}catch(e){}
const saveProf=()=>{try{localStorage.setItem('mc-profile',JSON.stringify(PROF))}catch(e){}};
const GORD={S:4,A:3,B:2,C:1};

const COL={cost:250,time:20,hp:900,yield:5,sup:8,range:300,dmg:5,rel:.8,r:60,regen:3},MSREGEN=2,MSREGENDELAY=12,CALM=800;

const WAVE={Rusher:70,Raider:85,Expander:100,Turtle:130},WAVEDIFF={Easy:1.5,Normal:1,Hard:.7};
