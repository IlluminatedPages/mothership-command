/* ================= AUDIO ENGINE ================= */
const S={ctx:null,cd:{},next:0,step:0,inten:0,amb:null};
function audio(){if(S.ctx){if(S.ctx.state==='suspended')S.ctx.resume().catch(()=>{});return}
  try{const A=new(window.AudioContext||window.webkitAudioContext)();S.ctx=A;
    const comp=A.createDynamicsCompressor();comp.threshold.value=-16;comp.knee.value=12;comp.ratio.value=4;comp.attack.value=.004;comp.release.value=.25;
    S.master=A.createGain();S.master.gain.value=.9;S.master.connect(comp);comp.connect(A.destination);
    const len=A.sampleRate*2.8,ir=A.createBuffer(2,len,A.sampleRate);for(let ch=0;ch<2;ch++){const d=ir.getChannelData(ch);for(let i=0;i<len;i++)d[i]=(R()*2-1)*Math.pow(1-i/len,3.2)*(i<A.sampleRate*.01?i/(A.sampleRate*.01):1)}
    S.rev=A.createConvolver();S.rev.buffer=ir;S.revIn=A.createGain();S.revIn.gain.value=1;S.revIn.connect(S.rev);const rg=A.createGain();rg.gain.value=.5;S.rev.connect(rg);rg.connect(S.master);
    S.mus=A.createGain();S.mus.connect(S.master);const ms=A.createGain();ms.gain.value=.35;S.mus.connect(ms);ms.connect(S.revIn);
    S.fx=A.createGain();S.fx.connect(S.master);const fs=A.createGain();fs.gain.value=.28;S.fx.connect(fs);fs.connect(S.revIn);
    S.dl=A.createDelay(1);S.dl.delayTime.value=60/100*.75;const fb=A.createGain();fb.gain.value=.38;const df=A.createBiquadFilter();df.type='lowpass';df.frequency.value=2600;S.dl.connect(df);df.connect(fb);fb.connect(S.dl);S.dlIn=A.createGain();S.dlIn.gain.value=.5;S.dlIn.connect(S.dl);df.connect(S.mus);
    const n=A.sampleRate*2,b=A.createBuffer(1,n,A.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=R()*2-1;S.noise=b;
    const cur=new Float32Array(1024);for(let i=0;i<1024;i++){const x=i/512-1;cur[i]=Math.tanh(x*3.2)}S.curve=cur;
    S.ambG=A.createGain();S.ambG.gain.value=0;S.ambG.connect(S.fx);const as=A.createBufferSource();as.buffer=b;as.loop=true;const af=A.createBiquadFilter();af.type='lowpass';af.frequency.value=140;const af2=A.createBiquadFilter();af2.type='peaking';af2.frequency.value=60;af2.gain.value=8;as.connect(af);af.connect(af2);af2.connect(S.ambG);as.start();
    applyVol();S.next=A.currentTime+.1}catch(e){S.ctx=null}}
function applyVol(){if(!S.ctx)return;S.mus.gain.value=SET.music/100*.9;S.fx.gain.value=SET.sfx/100}
const mf=m=>440*2**((m-69)/12);
function env(g,t,a,v,dur,hold=0){g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(v,.0002),t+a);if(hold)g.gain.setValueAtTime(Math.max(v,.0002),t+a+hold);g.gain.exponentialRampToValueAtTime(0.0001,t+a+hold+dur)}
function out(pan){const A=S.ctx;if(A.createStereoPanner&&pan){const p=A.createStereoPanner();p.pan.value=cl(pan,-1,1);p.connect(S.fx);setTimeout(()=>{try{p.disconnect()}catch(e){}},4000);return p}return S.fx}
function osc(type,f,t,dur,v,o,f2,a=.004,det=0){const A=S.ctx,os=A.createOscillator(),g=A.createGain();os.type=type;os.frequency.setValueAtTime(f,t);if(det)os.detune.value=det;if(f2)os.frequency.exponentialRampToValueAtTime(f2,t+a+dur);env(g,t,a,v,dur);os.connect(g);g.connect(o);os.start(t);os.stop(t+a+dur+.05);return os}
function nz(t,dur,v,ft,f,f2,o,a=.004,q=1,dist=false){const A=S.ctx,s=A.createBufferSource(),fl=A.createBiquadFilter(),g=A.createGain();s.buffer=S.noise;fl.type=ft;fl.Q.value=q;fl.frequency.setValueAtTime(f,t);if(f2)fl.frequency.exponentialRampToValueAtTime(f2,t+a+dur);env(g,t,a,v,dur);
  if(dist){const ws=A.createWaveShaper();ws.curve=S.curve;s.connect(ws);ws.connect(fl)}else s.connect(fl);fl.connect(g);g.connect(o);s.start(t,R()*1.5);s.stop(t+a+dur+.05)}
const CD={broad:.06,laser:.045,flak:.05,bomb:.09,missile:.12,boom:.07,bigboom:.3,build:.08,claim:.5,alert:1,click:.04,volley:.25,ability:.1,callout:.3,hit:.05};
function sfx(k,x,y){try{sfx_(k,x,y)}catch(e){}}
function sfx_(k,x,y){if(!S.ctx||SET.sfx<=0||(G&&G.demo))return;const A=S.ctx,t=A.currentTime+.005;if(S.cd[k]>t)return;S.cd[k]=t+(CD[k]||.05);
  let v=1,pan=0;if(x!=null&&G){const sx=(x-G.cam.x)*G.cam.z,sy=(y-G.cam.y)*G.cam.z,d=hyp(sx,sy)/Math.max(VW,VH);v=cl(1.15-d,.04,1)*cl(G.cam.z*1.4,.3,1);pan=cl(sx/(VW/2),-1,1)*.75;if(v<.06)return}
  const o=out(pan),jit=1+(R()-.5)*.08;
  switch(k){
  case'broad':osc('sine',75*jit,t,.32,.42*v,o,32);nz(t,.07,.32*v,'bandpass',1400*jit,600,o,.002,1.2);nz(t+.01,.55,.2*v,'lowpass',900,140,o,.01);break;
  case'volley':for(let i=0;i<6;i++){const tt=t+i*.045+R()*.02;osc('sine',70*(1+R()*.1),tt,.4,.38,o,30);nz(tt,.08,.3,'bandpass',1200+R()*600,500,o,.002,1.2)}nz(t,1.6,.55,'lowpass',1200,90,o,.02,1,true);osc('sine',48,t,1.1,.55,o,24);break;
  case'laser':osc('sawtooth',1700*jit,t,.09,.05*v,o,380);osc('square',900*jit,t,.06,.025*v,o,300);break;
  case'flak':nz(t,.04,.16*v,'highpass',2800,0,o,.001);nz(t+.05,.035,.1*v,'highpass',3200,0,o,.001);osc('square',180,t,.03,.03*v,o,90);break;
  case'bomb':osc('sine',62,t,.6,.5*v,o,26);nz(t,.9,.4*v,'lowpass',1600,80,o,.005,1,true);nz(t,.12,.25*v,'bandpass',600,200,o,.002);break;
  case'missile':nz(t,.5,.16*v,'bandpass',500,2600,o,.03,2);osc('sawtooth',220,t,.4,.03*v,o,440,.02);break;
  case'boom':osc('sine',70*jit,t,.7,.5*v,o,26);nz(t,1.1,.45*v,'lowpass',2200,100,o,.004,1,true);for(let i=0;i<4;i++)nz(t+.05+R()*.4,.04,.12*v,'highpass',2500,0,o,.001);break;
  case'bigboom':for(let i=0;i<4;i++){const tt=t+i*.18;osc('sine',55,tt,1.4,.6,o,20);nz(tt,2,.6,'lowpass',1500,60,o,.01,1,true)}for(let i=0;i<14;i++)nz(t+R()*1.4,.05,.15,'highpass',2000,0,o,.001);break;
  case'hit':nz(t,.05,.08*v,'bandpass',3000,1500,o,.001,3);break;
  case'build':osc('triangle',660,t,.12,.08,o);osc('triangle',990,t+.07,.16,.08,o);osc('sine',1320,t+.14,.2,.05,o);break;
  case'claim':[523,659,784,1046].forEach((f,i)=>{osc('triangle',f,t+i*.08,.35,.1,o);osc('sine',f*2,t+i*.08,.25,.03,o)});break;
  case'alert':for(let i=0;i<2;i++){osc('square',880,t+i*.24,.1,.04,o,860);osc('square',660,t+i*.24+.12,.1,.04,o,640)}break;
  case'click':osc('sine',1100,t,.035,.04,o,800);break;
  case'ability':osc('sawtooth',220,t,.35,.06,o,880,.01);nz(t,.35,.08,'bandpass',800,4000,o,.02,4);break;
  case'callout':osc('sawtooth',110,t,.5,.06,o,55,.02);osc('sine',220,t,.5,.05,o,110,.02);break;
  case'win':[[392,523,659],[440,554,698],[523,659,784]].forEach((ch,i)=>ch.forEach(f=>osc('sawtooth',f,t+i*.35,.9,.035,o,0,.03,7)));osc('sine',131,t,2,.2,o);break;
  case'lose':[[392,466,587],[349,415,523],[262,311,392]].forEach((ch,i)=>ch.forEach(f=>osc('sawtooth',f,t+i*.45,1.1,.035,o,0,.05,-7)));osc('sine',65,t,2.5,.25,o);break}}
/* ---- music: chord progression with layered intensity ---- */
const PROG=[[45,[57,60,64]],[41,[57,60,65]],[48,[55,60,64]],[43,[55,59,62]],[45,[57,60,64]],[41,[57,60,65]],[38,[57,62,65]],[40,[56,59,64]]];
const PROG2=[[50,[57,62,65]],[45,[57,60,64]],[46,[58,62,65]],[40,[56,59,64]],[50,[57,62,65]],[45,[57,60,64]],[43,[55,59,62]],[40,[56,59,64]]];
function pad(t,notes,dur,bright){const A=S.ctx,f=A.createBiquadFilter(),g=A.createGain();f.type='lowpass';f.Q.value=2;f.frequency.setValueAtTime(bright*.5,t);f.frequency.linearRampToValueAtTime(bright,t+dur*.5);f.frequency.linearRampToValueAtTime(bright*.6,t+dur);
  g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(.05,t+.8);g.gain.setValueAtTime(.05,t+dur-.4);g.gain.exponentialRampToValueAtTime(0.0001,t+dur+1.4);f.connect(g);g.connect(S.mus);
  for(const m of notes)for(const d of[-9,9]){const o=A.createOscillator();o.type='sawtooth';o.frequency.value=mf(m);o.detune.value=d;o.connect(f);o.start(t);o.stop(t+dur+1.5)}}
function kick(t,v){osc('sine',140,t,.32,.55*v,S.mus,40,.002)}
function snare(t,v){nz(t,.16,.22*v,'bandpass',1800,900,S.mus,.002,.8);osc('triangle',190,t,.1,.12*v,S.mus,120)}
function hat(t,v,open){nz(t,open?.18:.04,.07*v,'highpass',7500,0,S.mus,.001)}
function music(){if(!S.ctx||SET.music<=0)return;const A=S.ctx,inG=G&&!G.over&&!G.paused&&!G.demo&&!$('game').hidden,bpm=inG?100:76,st=60/bpm/4;
  S.inten+=((inG&&G.combat>0?1:inG?.35:0)-S.inten)*.02;S.ambG&&(S.ambG.gain.value=inG?.05:0);if(S.next<A.currentTime)S.next=A.currentTime+.05;
  while(S.next<A.currentTime+.3){const t=S.next,sec=Math.floor(S.step/128)%2,bar=Math.floor(S.step/16)%8,[root,ch]=(sec?PROG2:PROG)[bar],i=S.step%16,I=S.inten;
    if(i===0){pad(t,ch,st*16,inG?1400+I*1400:900);osc('sine',mf(root-12),t,st*14,.16,S.mus,0,.05)}
    const arp=[0,1,2,1,0,2,1,2],note=ch[arp[i%8]]+12+(i>=8?12:0);
    if(inG||i%2===0){const o=osc('triangle',mf(note),t,st*1.6,inG?.045:.035,S.mus);const g=A.createGain();g.gain.value=.6;o.connect(g);g.connect(S.dlIn)}
    if(inG&&I>.2){if(i%2===0){const bo=A.createOscillator(),bf=A.createBiquadFilter(),bg=A.createGain();bo.type='sawtooth';bo.frequency.value=mf(root+(i%8===6?7:0));bf.type='lowpass';bf.Q.value=6;bf.frequency.setValueAtTime(300+I*900,t);bf.frequency.exponentialRampToValueAtTime(120,t+st*1.8);env(bg,t,.005,.12*I,st*1.6);bo.connect(bf);bf.connect(bg);bg.connect(S.mus);bo.start(t);bo.stop(t+st*2)}
      if(I>.55){if(i===0||i===8||i===11)kick(t,I);if(i===4||i===12)snare(t,I);hat(t,I*.8,i%4===2)}else if(i%4===2)hat(t,.5)}
    else if(i===0&&S.step%32===0&&!inG)nz(t,2.5,.03,'bandpass',600,2400,S.mus,.8,6);
    S.next+=st;S.step++}}
addEventListener('pointerdown',audio,{once:true});
addEventListener('keydown',audio,{once:true});
