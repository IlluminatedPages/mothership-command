/* ================= AUDIO ENGINE (v1.1: warm mix, ear-safe) ================= */
const S={ctx:null,cd:{},next:0,step:0,inten:0,amb:null,voices:0};
function audio(){if(S.ctx){if(S.ctx.state==='suspended')S.ctx.resume().catch(()=>{});return}
  try{const A=new(window.AudioContext||window.webkitAudioContext)();S.ctx=A;
    // master: gentle compression, top-end shelf cut, brick-wall-ish limiter
    const comp=A.createDynamicsCompressor();comp.threshold.value=-22;comp.knee.value=18;comp.ratio.value=3;comp.attack.value=.01;comp.release.value=.3;
    const shelf=A.createBiquadFilter();shelf.type='highshelf';shelf.frequency.value=3400;shelf.gain.value=-9;
    const lp=A.createBiquadFilter();lp.type='lowpass';lp.frequency.value=9000;lp.Q.value=.5;
    const lim=A.createDynamicsCompressor();lim.threshold.value=-6;lim.knee.value=0;lim.ratio.value=20;lim.attack.value=.002;lim.release.value=.12;
    S.master=A.createGain();S.master.gain.value=.62;S.master.connect(comp);comp.connect(shelf);shelf.connect(lp);lp.connect(lim);lim.connect(A.destination);
    // hall reverb, darkened
    const len=A.sampleRate*3.2,ir=A.createBuffer(2,len,A.sampleRate);for(let ch=0;ch<2;ch++){const d=ir.getChannelData(ch);let lpv=0;for(let i=0;i<len;i++){lpv+=((R()*2-1)-lpv)*.35;d[i]=lpv*Math.pow(1-i/len,2.6)*(i<A.sampleRate*.02?i/(A.sampleRate*.02):1)}}
    S.rev=A.createConvolver();S.rev.buffer=ir;S.revIn=A.createGain();const pd=A.createDelay(.2);pd.delayTime.value=.032;S.revIn.connect(pd);pd.connect(S.rev);const rg=A.createGain();rg.gain.value=.55;S.rev.connect(rg);rg.connect(S.master);
    S.mus=A.createGain();S.duck=A.createGain();S.mus.connect(S.duck);S.duck.connect(S.master);const ms=A.createGain();ms.gain.value=.5;S.mus.connect(ms);ms.connect(S.revIn);
    S.fx=A.createGain();const fxlp=A.createBiquadFilter();fxlp.type='lowpass';fxlp.frequency.value=7000;S.fx.connect(fxlp);fxlp.connect(S.master);const fs=A.createGain();fs.gain.value=.22;S.fx.connect(fs);fs.connect(S.revIn);
    S.ui=A.createGain();S.ui.connect(S.master);const us=A.createGain();us.gain.value=.15;S.ui.connect(us);us.connect(S.revIn);
    S.dl=A.createDelay(1);S.dl.delayTime.value=60/84*.75;const fb=A.createGain();fb.gain.value=.32;const df=A.createBiquadFilter();df.type='lowpass';df.frequency.value=1800;S.dl.connect(df);df.connect(fb);fb.connect(S.dl);S.dlIn=A.createGain();S.dlIn.gain.value=.45;S.dlIn.connect(S.dl);df.connect(S.mus);
    const n=A.sampleRate*2,b=A.createBuffer(1,n,A.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=R()*2-1;S.noise=b;
    const cur=new Float32Array(1024);for(let i=0;i<1024;i++){const x=i/512-1;cur[i]=Math.tanh(x*1.8)}S.curve=cur;
    S.ambG=A.createGain();S.ambG.gain.value=0;S.ambG.connect(S.fx);const as=A.createBufferSource();as.buffer=b;as.loop=true;const af=A.createBiquadFilter();af.type='lowpass';af.frequency.value=120;as.connect(af);af.connect(S.ambG);as.start();
    applyVol();S.next=A.currentTime+.1}catch(e){S.ctx=null}}
function applyVol(){if(!S.ctx)return;S.mus.gain.value=SET.music/100*.8;S.fx.gain.value=SET.sfx/100*.85;S.ui.gain.value=SET.sfx/100*.7}
const mf=m=>440*2**((m-69)/12);
function env(g,t,a,v,dur,hold=0){g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(v,.0002),t+a);if(hold)g.gain.setValueAtTime(Math.max(v,.0002),t+a+hold);g.gain.exponentialRampToValueAtTime(0.0001,t+a+hold+dur)}
function out(pan,bus){const A=S.ctx,B=bus||S.fx;if(A.createStereoPanner&&pan){const p=A.createStereoPanner();p.pan.value=cl(pan,-1,1);p.connect(B);setTimeout(()=>{try{p.disconnect()}catch(e){}},4000);return p}return B}
function voice(dur){S.voices++;setTimeout(()=>S.voices--,dur*1000+60)}
function osc(type,f,t,dur,v,o,f2,a=.006,det=0){const A=S.ctx,os=A.createOscillator(),g=A.createGain();os.type=type;os.frequency.setValueAtTime(f,t);if(det)os.detune.value=det;if(f2)os.frequency.exponentialRampToValueAtTime(f2,t+a+dur);env(g,t,a,v,dur);os.connect(g);g.connect(o);os.start(t);os.stop(t+a+dur+.05);voice(a+dur);return os}
function nz(t,dur,v,ft,f,f2,o,a=.004,q=1,dist=false){const A=S.ctx,s=A.createBufferSource(),fl=A.createBiquadFilter(),g=A.createGain();s.buffer=S.noise;fl.type=ft;fl.Q.value=q;fl.frequency.setValueAtTime(f,t);if(f2)fl.frequency.exponentialRampToValueAtTime(f2,t+a+dur);env(g,t,a,v,dur);
  if(dist){const ws=A.createWaveShaper();ws.curve=S.curve;s.connect(ws);ws.connect(fl)}else s.connect(fl);fl.connect(g);g.connect(o);s.start(t,R()*1.5);s.stop(t+a+dur+.05);voice(a+dur)}
// soft tone: sine + quiet triangle an octave up, lowpassed
function tone(f,t,dur,v,o,a=.01,f2){osc('sine',f,t,dur,v,o,f2,a);osc('triangle',f*2,t,dur*.7,v*.18,o,f2?f2*2:0,a)}
const CD={flame:.12,zap:.15,ascend:3,sw:.5,shield:1,cloak:1,wave:3,tier:1,repair:6,broad:.08,laser:.07,flak:.07,bomb:.12,missile:.15,boom:.09,bigboom:.35,build:.08,claim:.5,alert:1.2,click:.03,volley:.3,ability:.12,callout:.4,hit:.08,ui:.035,uihi:.06,ms:.25,cannon:.12,form:.15,deny:.25};
function sfx(k,x,y){try{sfx_(k,x,y)}catch(e){}}
const UIK={ascend:1,shield:1,cloak:1,ui:1,uihi:1,ms:1,deny:1,form:1,click:1,wave:1,tier:1};
function sfx_(k,x,y){if(!S.ctx||SET.sfx<=0||(G&&G.demo&&!UIK[k]))return;const A=S.ctx,t=A.currentTime+.005;if(S.cd[k]>t)return;
  if(S.voices>48&&!UIK[k]&&k!=='bigboom'&&k!=='alert')return;S.cd[k]=t+(CD[k]||.05);
  let v=1,pan=0;if(x!=null&&G){const sx=(x-G.cam.x)*G.cam.z,sy=(y-G.cam.y)*G.cam.z,d=hyp(sx,sy)/Math.max(VW,VH);v=cl(1.15-d,.04,1)*cl(G.cam.z*1.4,.3,1);pan=cl(sx/(VW/2),-1,1)*.6;if(v<.06)return}
  let o=out(pan,UIK[k]?S.ui:S.fx);const jit=1+(R()-.5)*.06;
  if(!UIK[k]&&v<.7){const lp=A.createBiquadFilter();lp.type='lowpass';lp.frequency.value=1200+v*9000;lp.connect(o);o=lp;setTimeout(()=>{try{lp.disconnect()}catch(e){}},3000)}
  if((k==='bigboom'||k==='cannon'||k==='volley'||(k==='boom'&&v>.6))&&S.duck){const g=S.duck.gain,n=A.currentTime;g.cancelScheduledValues(n);g.setValueAtTime(g.value,n);g.linearRampToValueAtTime(k==='bigboom'?.45:.65,n+.03);g.linearRampToValueAtTime(1,n+(k==='bigboom'?1.6:.7))}
  switch(k){
  case'broad':osc('sine',82*jit,t,.36,.36*v,o,36);nz(t,.06,.14*v,'bandpass',900*jit,400,o,.003,1);nz(t+.01,.5,.13*v,'lowpass',700,120,o,.01);break;
  case'volley':for(let i=0;i<6;i++){const tt=t+i*.05+R()*.02;osc('sine',72*(1+R()*.1),tt,.45,.3,o,30);nz(tt,.07,.12,'bandpass',800+R()*300,350,o,.003,1)}nz(t,1.5,.32,'lowpass',800,80,o,.03,1,true);osc('sine',46,t,1.2,.4,o,24);break;
  case'laser':{const r=S.race;if(r==='Electrum'){nz(t,.06,.06*v,'bandpass',2600*jit,1200,o,.001,5);osc('sine',1400*jit,t,.06,.035*v,o,500,.002)}
    else if(r==='Gemma'){tone(1560*jit,t,.16,.03*v,o,.002,1320)}else if(r==='Gelida'){tone(1320*jit,t,.14,.025*v,o,.002);tone(1980*jit,t+.02,.12,.015*v,o,.002)}
    else if(r==='Acidus'){nz(t,.12,.07*v,'bandpass',900*jit,300,o,.004,3);osc('sine',320*jit,t,.1,.03*v,o,140,.004)}else if(r==='Vulcania'){osc('sine',180*jit,t,.14,.08*v,o,70,.003);nz(t,.08,.04*v,'lowpass',1600,400,o,.002,1)}
    else if(r==='Procella'){nz(t,.14,.05*v,'bandpass',1200*jit,3200,o,.01,2);osc('sine',900*jit,t,.06,.025*v,o,400,.002)}else if(r==='Arida'){osc('sine',520*jit,t,.12,.06*v,o,200,.003);nz(t,.05,.03*v,'bandpass',1800,900,o,.002,2)}
    else{osc('sine',760*jit,t,.11,.07*v,o,240,.003);osc('triangle',380*jit,t,.08,.03*v,o,150,.003)}break}
  case'wave':brass(t,[45,52,57],1.6,.05);osc('sine',55,t,1.8,.18,o,41,.4);taiko(t+.05,.8);taiko(t+.45,.6);break;
  case'flame':nz(t,.45,.16*v,'bandpass',700,500,o,.02,1.5);nz(t,.3,.08*v,'lowpass',300,60,o,.01,1);break;
  case'zap':for(let i=0;i<4;i++)nz(t+i*.03,.05,.12*v,'bandpass',3000+R()*2000,1500,o,.001,6);osc('square',90,t,.25,.05*v,o,50,.003);break;
  case'ascend':brass(t,[36,43,48,55,60],2.6,.07);[48,55,60,64,67,72].forEach((m,i)=>tone(mf(m),t+.2+i*.12,1.6,.04,o,.05));osc('sine',41,t,2.4,.3,o,55,.3);taiko(t,.9);taiko(t+.4,.7);taiko(t+.8,1);nz(t,2.2,.08,'bandpass',600,3000,o,.6,2);break;
  case'sw':{const r=S.swr;if(r==='Terra'){for(let i=0;i<4;i++)osc('sine',58,t+i*.14,.9,.45*v,o,24,.003);nz(t,1.4,.25*v,'lowpass',900,60,o,.01,1,true)}
    else if(r==='Arida'){for(let i=0;i<10;i++)osc('sawtooth',220+R()*180,t+i*.05,.35,.02*v,o,320,.01);nz(t,1.6,.12*v,'bandpass',900,1400,o,.05,4)}
    else if(r==='Acidus'){nz(t,2.2,.22*v,'highpass',2400,900,o,.08,1);osc('sine',110,t,1.6,.15*v,o,70,.2)}
    else if(r==='Gemma'){tone(mf(72),t,1.3,.08*v,o,.02,mf(96));tone(mf(79),t+.05,1.2,.05*v,o,.02,mf(103));osc('sine',60,t,1,.3*v,o,30,.01);nz(t,1,.1*v,'bandpass',4000,1500,o,.02,3)}
    else if(r==='Electrum'){for(let i=0;i<8;i++)nz(t+i*.07,.06,.18*v,'bandpass',2600+R()*1500,1200,o,.001,5);osc('square',60,t,.8,.06*v,o,40,.005);osc('sine',1800,t,.5,.04*v,o,200,.003)}
    else if(r==='Vulcania'){osc('sine',38,t,2.4,.5*v,o,22,.05);nz(t,2.6,.35*v,'lowpass',600,40,o,.05,1,true);nz(t+.05,.8,.15*v,'bandpass',300,80,o,.01,1)}
    else if(r==='Procella'){nz(t,2.8,.25*v,'bandpass',500,2200,o,.4,3);nz(t+.3,2.4,.18*v,'bandpass',1400,400,o,.4,3);osc('sine',70,t,2,.15*v,o,50,.3)}
    else{[84,88,91,96].forEach((m,i)=>tone(mf(m),t+i*.06,1.4,.04*v,o,.003));nz(t,1.2,.12*v,'highpass',5000,8000,o,.01,2)}break}
  case'tier':[60,64,67,72].forEach((m,i)=>tone(mf(m),t+i*.07,.9,.045,o,.02));brass(t,[48,55,60],1.2,.04);break;
  case'shield':[55,62,67].forEach((m,i)=>tone(mf(m),t+i*.06,1.1,.05,o,.08));nz(t,1,.05,'bandpass',400,2400,o,.3,3);break;
  case'cloak':osc('sine',880,t,1,.05,o,110,.05);nz(t,1.1,.06,'bandpass',3000,300,o,.05,2);tone(mf(76),t+.1,.6,.025,o,.05,mf(64));break;
  case'repair':tone(784,t,.18,.025,o,.01);tone(1175,t+.08,.22,.02,o,.01);break;
  case'flak':nz(t,.05,.1*v,'bandpass',1500,700,o,.002,1.5);nz(t+.06,.05,.07*v,'bandpass',1800,800,o,.002,1.5);break;
  case'bomb':osc('sine',60,t,.65,.42*v,o,26);nz(t,.9,.26*v,'lowpass',1000,70,o,.008,1,true);break;
  case'cannon':osc('sine',52*jit,t,.9,.6*v,o,22,.002);osc('sine',104*jit,t,.25,.25*v,o,40,.002);nz(t,.14,.3*v,'bandpass',600,180,o,.002,.9);nz(t+.02,1.3,.28*v,'lowpass',1400,60,o,.01,1,true);nz(t+.05,.9,.1*v,'bandpass',2400,500,o,.2,2);break;
  case'missile':nz(t,.5,.08*v,'bandpass',420,1500,o,.04,2);osc('sine',200,t,.4,.03*v,o,320,.03);break;
  case'boom':osc('sine',66*jit,t,.75,.42*v,o,26);nz(t,1.1,.3*v,'lowpass',1300,90,o,.006,1,true);break;
  case'bigboom':for(let i=0;i<4;i++){const tt=t+i*.2;osc('sine',52,tt,1.6,.5,o,20);nz(tt,2.2,.4,'lowpass',1000,50,o,.02,1,true)}break;
  case'hit':nz(t,.06,.05*v,'bandpass',1600,900,o,.002,2);break;
  case'build':tone(587,t,.14,.06,o);tone(880,t+.08,.2,.05,o);break;
  case'claim':[523,659,784,1046].forEach((f,i)=>tone(f,t+i*.1,.5,.07,o,.02));break;
  case'alert':for(let i=0;i<2;i++){tone(784,t+i*.32,.22,.08,o,.01);tone(587,t+i*.32+.14,.26,.07,o,.01)}break;
  case'click':tone(1050,t,.05,.035,o,.003,820);break;
  case'ui':tone(1320,t,.045,.045,o,.002,1180);nz(t,.02,.02,'bandpass',3200,0,o,.001,3);break;
  case'uihi':tone(880,t,.08,.05,o,.003);tone(1320,t+.05,.1,.04,o,.003);break;
  case'deny':tone(330,t,.12,.06,o,.004,290);tone(277,t+.09,.16,.05,o,.004,250);break;
  case'form':tone(660,t,.07,.04,o,.003);tone(990,t+.06,.09,.035,o,.003);nz(t,.18,.03,'bandpass',1200,2800,o,.03,3);break;
  case'ms':{const ch=[41,48,53,57];osc('sine',mf(29),t,.9,.22,o,0,.04);ch.forEach((m,i)=>tone(mf(m+12),t+.02+i*.045,.7,.035,o,.03));nz(t,.6,.05,'bandpass',300,1200,o,.15,4);break}
  case'ability':osc('sine',220,t,.35,.07,o,660,.02);nz(t,.35,.05,'bandpass',600,2400,o,.03,3);break;
  case'callout':osc('sine',110,t,.6,.12,o,55,.03);tone(220,t,.5,.04,o,.03,110);break;
  case'win':[[67,72,76],[69,73,77],[72,76,79]].forEach((ch,i)=>ch.forEach(m=>tone(mf(m),t+i*.4,1.2,.05,o,.04)));osc('sine',65,t,2.2,.2,o);break;
  case'lose':[[67,70,74],[65,68,72],[60,63,67]].forEach((ch,i)=>ch.forEach(m=>tone(mf(m),t+i*.5,1.3,.05,o,.06)));osc('sine',49,t,2.6,.2,o);break}}
/* ---- music v1.1b: themed score — 4 sections, recurring melody, layered by intensity ---- */
const SECT=[
  [[45,[57,60,64,67]],[41,[57,60,65,69]],[48,[55,60,64,67]],[43,[55,59,62,67]],[45,[57,60,64,71]],[41,[57,60,65,69]],[38,[57,62,65,69]],[40,[56,59,64,68]]],   // A: Am F C G — calm
  [[50,[57,62,65,69]],[46,[58,62,65,70]],[41,[57,60,65,69]],[48,[55,60,64,67]],[50,[57,62,65,69]],[46,[58,62,65,70]],[43,[55,59,62,67]],[40,[56,59,64,68]]], // B: Dm Bb F C — tension
  [[41,[57,60,65,69]],[48,[55,60,64,67]],[43,[55,59,62,67]],[45,[57,60,64,69]],[41,[57,60,65,69]],[48,[55,60,64,67]],[43,[55,59,62,67]],[44,[56,60,63,68]]], // C: F C G Am … Ab — heroic lift
  [[38,[57,62,65,69]],[46,[58,62,65,70]],[43,[55,58,62,67]],[45,[57,61,64,69]],[38,[57,62,65,69]],[46,[58,62,65,70]],[40,[55,59,64,68]],[45,[57,61,64,69]]]]; // D: Dm Bb Gm A — war
// recurring theme: scale-degree offsets into each chord (index into chord, plus octave) with rhythm in 16ths
const THEME=[[[0,2,6],[2,1,2],[3,3,4],[8,2,8]],[[0,3,4],[4,2,4],[8,1,8]],[[0,0,8],[8,2,4],[12,1,4]],[[0,3,6],[6,2,2],[8,1,2],[10,0,6]]];
function lead(t,m,dur,v){const A=S.ctx,o=A.createOscillator(),o2=A.createOscillator(),g=A.createGain(),f=A.createBiquadFilter(),lf=A.createOscillator(),lg=A.createGain();
  o.type='sine';o2.type='triangle';o.frequency.value=o2.frequency.value=mf(m);o2.detune.value=4;lf.frequency.value=5.2;lg.gain.value=0;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(7,t+Math.min(dur*.6,.6));lf.connect(lg);lg.connect(o.detune);lg.connect(o2.detune);
  f.type='lowpass';f.frequency.value=1300;const g2=A.createGain();g2.gain.value=.18;o.connect(g);o2.connect(g2);g2.connect(g);g.connect(f);f.connect(S.mus);const d2=A.createGain();d2.gain.value=.4;f.connect(d2);d2.connect(S.dlIn);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.06);g.gain.setValueAtTime(v,t+dur*.7);g.gain.exponentialRampToValueAtTime(.0001,t+dur+.5);for(const x of[o,o2,lf]){x.start(t);x.stop(t+dur+.6)}voice(dur+.6)}
function brass(t,notes,dur,v){const A=S.ctx,f=A.createBiquadFilter(),g=A.createGain();f.type='lowpass';f.Q.value=1.2;f.frequency.setValueAtTime(250,t);f.frequency.exponentialRampToValueAtTime(1500,t+dur*.6);f.frequency.exponentialRampToValueAtTime(400,t+dur);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+dur*.55);g.gain.exponentialRampToValueAtTime(.0001,t+dur+.4);f.connect(g);g.connect(S.mus);
  for(const m of notes)for(const d of[-8,8]){const o=A.createOscillator();o.type='triangle';o.frequency.value=mf(m);o.detune.value=d;o.connect(f);o.start(t);o.stop(t+dur+.5)}voice(dur+.5)}
function choir(t,notes,dur,v){const A=S.ctx,g=A.createGain(),out=A.createGain();out.gain.value=1;
  const f1=A.createBiquadFilter(),f2=A.createBiquadFilter();f1.type='bandpass';f1.frequency.value=650;f1.Q.value=4;f2.type='bandpass';f2.frequency.value=1050;f2.Q.value=5;
  g.connect(f1);g.connect(f2);f1.connect(out);f2.connect(out);out.connect(S.mus);const r2=A.createGain();r2.gain.value=.8;out.connect(r2);r2.connect(S.revIn);
  out.gain.setValueAtTime(.0001,t);out.gain.exponentialRampToValueAtTime(v,t+dur*.35);out.gain.setValueAtTime(v,t+dur*.7);out.gain.exponentialRampToValueAtTime(.0001,t+dur+1.5);
  for(const m of notes)for(const d of[-9,0,9]){const o=A.createOscillator(),lf=A.createOscillator(),lg=A.createGain();o.type='sawtooth';o.frequency.value=mf(m);o.detune.value=d;lf.frequency.value=4.6+R();lg.gain.value=5;lf.connect(lg);lg.connect(o.detune);
    const lp=A.createBiquadFilter();lp.type='lowpass';lp.frequency.value=1500;o.connect(lp);lp.connect(g);o.start(t);o.stop(t+dur+1.6);lf.start(t);lf.stop(t+dur+1.6)}voice(dur+1.6)}
function pad(t,notes,dur,bright){const A=S.ctx,f=A.createBiquadFilter(),g=A.createGain();f.type='lowpass';f.Q.value=.7;f.frequency.setValueAtTime(bright*.55,t);f.frequency.linearRampToValueAtTime(bright,t+dur*.5);f.frequency.linearRampToValueAtTime(bright*.65,t+dur);
  g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(.028,t+1.4);g.gain.setValueAtTime(.028,t+dur-.3);g.gain.exponentialRampToValueAtTime(0.0001,t+dur+1.8);f.connect(g);g.connect(S.mus);
  for(const m of notes)for(const [ty,dt,lv,pn] of[['triangle',-7,1,-.55],['triangle',7,1,.55],['sine',0,1.4,0]]){const o=A.createOscillator(),og=A.createGain();o.type=ty;o.frequency.value=mf(m);o.detune.value=dt;og.gain.value=lv;o.connect(og);if(pn&&A.createStereoPanner){const p=A.createStereoPanner();p.pan.value=pn;og.connect(p);p.connect(f)}else og.connect(f);o.start(t);o.stop(t+dur+2)}
  voice(dur+2)}
function pluck(t,m,v){const A=S.ctx,o=A.createOscillator(),f=A.createBiquadFilter(),g=A.createGain();o.type='triangle';o.frequency.value=mf(m);f.type='lowpass';f.frequency.setValueAtTime(900,t);f.frequency.exponentialRampToValueAtTime(220,t+.2);env(g,t,.003,v,.2);o.connect(f);f.connect(g);g.connect(S.mus);o.start(t);o.stop(t+.3);voice(.3)}
function kick(t,v){osc('sine',110,t,.34,.4*v,S.mus,38,.003)}
function snare(t,v){nz(t,.26,.06*v,'bandpass',800,450,S.mus,.004,.7);osc('sine',180,t,.12,.055*v,S.mus,130)}
function hat(t,v){}
function taiko(t,v){osc('sine',72,t,.6,.3*v,S.mus,44,.004);nz(t,.18,.05*v,'lowpass',500,120,S.mus,.003)}
function music(){if(!S.ctx||SET.music<=0)return;const A=S.ctx,inG=G&&!G.over&&!G.paused&&!G.demo&&!$('game').hidden;
  S.inten+=((inG&&G.combat>0?1:inG?.3:0)-S.inten)*.015;const I=S.inten,bpm=inG?74+I*10:62,st=60/bpm/4;S.ambG&&(S.ambG.gain.value=inG?.035:0);if(S.next<A.currentTime)S.next=A.currentTime+.05;
  while(S.next<A.currentTime+.3){const t=S.next,bar=Math.floor(S.step/16),si=inG?(I>.6?(Math.floor(bar/8)%2?3:2):Math.floor(bar/8)%2):Math.floor(bar/8)%2,tr=inG&&G.t>ESC?2:0;
    let [root,ch]=SECT[si][bar%8];root+=tr;ch=ch.map(n=>n+tr);const i=S.step%16;
    if(i===0){const lowc=[ch[0]-12,ch[1]-12,ch[2],ch[3]];pad(t,lowc,st*16,inG?480+I*520:420);osc('sine',mf(root-12),t,st*15,.1,S.mus,0,.3);if(bar%2===0)choir(t,[ch[0],ch[2],ch[3]],st*32,inG?.016+I*.012:.012);if(inG&&I>.3&&(bar%4===0||si>=2))brass(t,[root,ch[0]-12,ch[2]-12],st*16,.045+I*.02)}
    // melody: recurring theme, every other bar pair; louder in battle
    {const ph=THEME[bar%4];if((!inG||I>.12)&&bar%8<6)for(const [s16,ci,len] of ph)if(s16===i)lead(t,ch[ci%4]+(ci>3?12:0),st*len*1.2,inG?.032+I*.018:.028)}
    // arpeggio (calm) or ostinato (battle)
    if(inG&&I>.35){if(i%2===0)pluck(t,ch[[0,2,1,2,0,3,1,2][(i/2)%8]]-12,.04*I)}
    else if(i%4===0){const o=osc('sine',mf(ch[[0,2,1,3][(i/4)%4]]),t,st*3.5,inG?.022:.02,S.mus,0,.02);const g=A.createGain();g.gain.value=.5;o.connect(g);g.connect(S.dlIn)}
    if(inG&&I>.2){if(i%4===0||i===14){const bo=A.createOscillator(),bf=A.createBiquadFilter(),bg=A.createGain();bo.type='triangle';bo.frequency.value=mf(root+(i===14?7:0));bf.type='lowpass';bf.Q.value=1;bf.frequency.setValueAtTime(240+I*500,t);bf.frequency.exponentialRampToValueAtTime(110,t+st*3);env(bg,t,.01,.1*I,st*3);bo.connect(bf);bf.connect(bg);bg.connect(S.mus);bo.start(t);bo.stop(t+st*3.5);voice(st*3.5)}
      if(I>.55){if(i===0||i===10)kick(t,I);if(i===8)snare(t,I);if(i===6||i===14)taiko(t,I*.7);if(i%4===2)hat(t,I)}else if(i===0&&bar%2===0)taiko(t,.45)}
    S.next+=st;S.step++}}
addEventListener('pointerdown',audio,{once:true});
addEventListener('keydown',audio,{once:true});
/* UI clicks for every button, segment, card and tab */
addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button,.seg>*,.mode,.card,.skin,.sector,.race,[data-k],[data-f],[data-a],[data-sq],[data-col],a');if(!b)return;audio();
  if(b.disabled||b.classList.contains('off')||b.classList.contains('dis')){sfx('deny');return}sfx(b.dataset&&(b.dataset.f||b.classList.contains('mode'))?'uihi':'ui')},true);
