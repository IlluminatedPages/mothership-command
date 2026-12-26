/* ================= RENDERER ================= */
let c=null;const CTX=new Map();const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
function target(canvas){let x=CTX.get(canvas);if(!x){x=canvas.getContext('2d');CTX.set(canvas,x)}c=x;DPR=Math.min(SET.bat?1:SET.qual==='High'?2:SET.qual==='Medium'?1.5:1,devicePixelRatio||1);
  const w=canvas.clientWidth||1,h=canvas.clientHeight||1;if(canvas.width!==Math.round(w*DPR)||canvas.height!==Math.round(h*DPR)){canvas.width=Math.round(w*DPR);canvas.height=Math.round(h*DPR)}VW=w;VH=h}
const SMOKE=(()=>{const k=cnv(64,64),x=k.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(70,74,84,.55)');g.addColorStop(.5,'rgba(48,52,60,.3)');g.addColorStop(1,'rgba(30,32,38,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return k})();
const DUST=Array.from({length:120},()=>({x:R(),y:R(),z:.6+R()*1.4,b:.2+R()*.5}));
function gl(col,x,y,r,a){if(a<=0)return;c.globalAlpha=Math.min(1,a);c.drawImage(glow(col),x-r,y-r,r*2,r*2)}
function poly(pts){c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath()}
function hpBar(x,y,w,f,z,col){const h=4/z/YK();c.fillStyle='rgba(0,0,0,.65)';c.fillRect(x-w/2-1/z,y-1/z,w+2/z,h+2/z);c.fillStyle=f>.5?'#8ff0c4':f>.25?'#ffd27f':'#ff5a4f';c.fillRect(x-w/2,y,w*cl(f,0,1),h);
  if(w*z>60){c.fillStyle='rgba(0,0,0,.6)';for(let i=1;i<10;i++)c.fillRect(x-w/2+w*i/10,y,1/z,h)}}
function label(t,x,y,z,col,size=13,wt=600){c.font=`${wt} ${size/z}px ${FONT}`;c.textAlign='center';if(D3){c.save();c.translate(x,y);c.scale(1,1/YK());x=y=0}c.fillStyle='rgba(0,0,0,.75)';c.fillText(t,x+1/z,y+1/z);c.fillStyle=col;c.fillText(t,x,y);if(D3)c.restore()}
function drawBG(cam,z){const sec=SECTORS[G.sector],neb=nebula(G.sector),ow=VW*1.3,oh=VH*1.3,B=G.B;
  c.globalAlpha=.8;c.drawImage(neb,-(cam.x/B)*VW*.1-(ow-VW)/2,-(cam.y/B)*VH*.1-(oh-VH)/2,ow,oh);c.globalAlpha=1;
  const tiles=starTiles();[.012,.035,.08].forEach((f,i)=>{const t=tiles[i],ox=((-cam.x*f*z)%512+512)%512-512,oy=((-cam.y*f*z)%512+512)%512-512;for(let x=ox;x<VW;x+=512)for(let y=oy;y<VH;y+=512)c.drawImage(t,x,y)});
  const sx=VW*sec.sx-cam.x*.006*z,sy=VH*sec.sy-cam.y*.006*z,sc=sec.sun.join(','),M=Math.max(VW,VH);c.globalCompositeOperation='lighter';
  gl(sc,sx,sy,M*.45,.1);gl(sc,sx,sy,M*.1,.28);gl('255,255,255',sx,sy,M*.018,.55);
  if(Q().glow){const g=c.createLinearGradient(sx-M*.4,sy,sx+M*.4,sy);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.5,`rgba(${sc},.1)`);g.addColorStop(1,'rgba(0,0,0,0)');c.globalAlpha=1;c.fillStyle=g;c.fillRect(sx-M*.4,sy-1.5,M*.8,3);
    const dx=VW/2-sx,dy=VH/2-sy;[[.4,.04,.06],[.7,.02,.08],[1.2,.06,.04],[1.6,.03,.05]].forEach(([t,r,a])=>gl(sc,sx+dx*t,sy+dy*t,M*r,a))}
  c.globalAlpha=1;c.globalCompositeOperation='source-over'}
function drawRing(p,R,cols,front){c.save();c.translate(p.x,p.y);c.rotate(-.35);c.scale(1,.3);for(let i=0;i<9;i++){const b=1.45+i*.085,col=i%3===1?cols[1]:cols[0];c.strokeStyle=css(col,i%4===3?.12:.42);c.lineWidth=R*.07;c.beginPath();c.arc(0,0,R*b,front?0:PI,front?PI:TAU);c.stroke()}c.restore()}
function drawPlanet(w,z){if(D3)return v3Planet(w,z);const p=w.planet,r=p.r,P=PTYPE[w.ptype],pl=planetSprite(w),now=time;
  const big=r*2*z*DPR>140;if((pl.t<0||(big&&now-pl.t>1/Q().phz))&&!G._pr){G._pr=1;pl.th+=(now-pl.t>1?0:now-pl.t)*.035;pl.t=now;renderPlanet(w)}
  c.globalCompositeOperation='lighter';gl(P.atm.join(','),p.x,p.y,r*2.1,w.alive?.42:.12);c.globalCompositeOperation='source-over';c.globalAlpha=1;
  if(w.alive&&!G.demo&&!foe(w.i,0)){c.globalAlpha=.16;c.strokeStyle=w.col;c.lineWidth=1.5/z;c.setLineDash([4/z,14/z]);c.beginPath();c.arc(p.x,p.y,HG.r,0,TAU);c.stroke();c.setLineDash([]);c.globalAlpha=1}   // home guard ring
  if(P.ring)drawRing(p,r,P.ring,false);c.drawImage(pl.c,p.x-r,p.y-r,r*2,r*2);if(P.ring)drawRing(p,r,P.ring,true);
  const g=c.createRadialGradient(p.x,p.y,r*.96,p.x,p.y,r*1.12);g.addColorStop(0,css(P.atm,.0));g.addColorStop(.3,css(P.atm,.35));g.addColorStop(1,css(P.atm,0));c.fillStyle=g;c.beginPath();c.arc(p.x,p.y,r*1.12,0,TAU);c.fill();
  if(z>.1)label(w.name.toUpperCase()+(G.demo?'':w.i===0?' · YOU':!foe(w.i,0)?' · ALLY':''),p.x,p.y+r+34/z,z,w.alive?w.col:'#6b7584',14,700)}
function drawMine(m,z){const own=m.owner!=null?G.worlds[m.owner]:null,a=asteroid(m.seed,m.rich>1),col=own?rgb(own.col):'200,210,225';
  c.save();c.translate(m.x,m.y);c.rotate(time*.15);c.setLineDash([12/z,10/z]);c.lineWidth=1.5/z;c.strokeStyle=`rgba(${col},${own?.45:.2})`;c.beginPath();c.arc(0,0,m.ring,0,TAU);c.stroke();c.setLineDash([]);
  if(own){c.lineWidth=2/z;c.strokeStyle=`rgba(${col},.8)`;for(let i=0;i<4;i++){c.beginPath();c.arc(0,0,m.r+16,i*PI/2+.2,i*PI/2+1.2);c.stroke()}}c.restore();
  if(!D3&&m.rich>1){c.globalCompositeOperation='lighter';gl('255,206,110',m.x,m.y,m.r*3.2,.32+.08*Math.sin(time*1.5));c.globalCompositeOperation='source-over';c.globalAlpha=1}
  if(!D3){const sc=m.r/46;c.save();c.translate(m.x,m.y);c.rotate(m.rot);c.drawImage(a.img,-a.w*sc/2,-a.w*sc/2,a.w*sc,a.w*sc);c.restore()}
  if(own&&!D3){c.globalCompositeOperation='lighter';gl(col,m.x,m.y,m.r*2,.25+.1*Math.sin(time*3));c.globalCompositeOperation='source-over';c.globalAlpha=1}
  if(m.cl!=null&&m.prog>0){const cw=G.worlds[m.cl];c.strokeStyle=cw.col;c.lineWidth=Math.max(5/z,5);c.lineCap='round';c.beginPath();c.arc(m.x,m.y,m.r+26,-PI/2,-PI/2+m.prog/(G.claim*(m.rich>1?1.5:1))*TAU);c.stroke();c.lineCap='butt'}
  const cc=colOf(m);if(cc){const ow=G.worlds[cc.w],col2=rgb(ow.col),done=cc.bt>=COL.time,cs=m.r/46;if(!D3){c.save();c.translate(m.x,m.y);c.rotate(-time*.3);c.scale(cs,cs);
    for(let i=0;i<3;i++){const a=i*TAU/3;c.save();c.rotate(a);c.fillStyle='#2b3440';c.fillRect(30,-7,22,14);c.strokeStyle=`rgba(${col2},.9)`;c.lineWidth=1.5;c.strokeRect(30,-7,22,14);c.fillStyle=done?`rgba(${col2},.95)`:'rgba(255,210,127,.8)';c.fillRect(46,-3,5,6);c.restore()}
    c.strokeStyle=`rgba(${col2},.7)`;c.lineWidth=2.5;c.setLineDash(done?[]:[6,6]);c.beginPath();c.arc(0,0,58,0,TAU);c.stroke();c.setLineDash([]);c.restore();}
    c.globalCompositeOperation='lighter';if(!D3)gl(col2,m.x,m.y,30,.6+.2*Math.sin(time*4));if(cc.hit>0){c.globalAlpha=cc.hit*2;c.strokeStyle=`rgba(${col2},.9)`;c.lineWidth=3/z;c.beginPath();c.arc(m.x,m.y,70,0,TAU);c.stroke()}c.globalCompositeOperation='source-over';c.globalAlpha=1;
    if(!G.demo)hpBar(m.x,m.y+m.r+34,110,cc.hp/cc.max,z)}
  if(z>.16){const fr=m.res/m.res0,bw=Math.max(60,m.r*1.6),by=m.y-m.r-22;if(z>.16&&!m.colonyMenu){c.fillStyle='rgba(0,0,0,.55)';c.fillRect(m.x-bw/2,by,bw,4/z);c.fillStyle=fr>.4?'#ffd27f':fr>.15?'#ff9a52':'#ff5a4f';c.fillRect(m.x-bw/2,by,bw*fr,4/z)}}
  if(z>.16)label(`${m.name}${m.rich>1?' · RICH ×'+m.rich:''}${m.res<=0?' · DEPLETED':''}${own?' · '+own.name:''}${cc?(cc.bt<COL.time?' · building colony '+Math.ceil(COL.time-cc.bt)+'s':' · colony'):''}${m.blocked?' · destroy colony to capture':m.contested?' · contested':m.cl!=null&&m.prog>0?' · '+Math.ceil(G.claim*(m.rich>1?1.5:1)-m.prog)+'s':''}`,m.x,m.y-m.r-34,z,own?own.col:'#aab6c6',12);
  if(G.sel==='mine'+G.mines.indexOf(m)){c.strokeStyle='rgba(143,211,255,.85)';c.lineWidth=2/z;c.setLineDash([8/z,6/z]);c.beginPath();c.arc(m.x,m.y,m.r+40,time,time+TAU);c.stroke();c.setLineDash([])}}
function drawMS(w,z){if(D3)return v3MS(w,z);const m=w.ms,col=rgb(w.col),sp=msSprites(w.race,w.col,skinName(w)),S=sp.w;
  c.globalCompositeOperation='lighter';gl(col,m.x,m.y,170,.22);if(m.moving){const bx=m.x-Math.cos(m.f)*90,by=m.y-Math.sin(m.f)*90;gl(engOf(w.race,w.col,skinName(w)),bx,by,50+Math.sin(time*30)*4,.8)}
  c.globalCompositeOperation='source-over';c.globalAlpha=1;
  c.save();c.translate(m.x,m.y);c.save();c.rotate(m.rot);c.drawImage(sp.ring,-S/2,-S/2,S,S);c.restore();c.rotate(-m.rot*.25+m.f);c.drawImage(sp.core,-S/2,-S/2,S,S);c.restore();
  if(z>.08&&!cloaked(m)){goldRing(m.x,m.y,118,m.rot*.6,z,col);if(w.tier>=4)ascendFX(w,m,z,col)}
  msFX(w,m,z);c.globalCompositeOperation='lighter';if(w.race==='Terra'||w.race==='Acidus'){gl(w.race==='Terra'?col:'255,90,60',m.x,m.y,30+Math.sin(time*3)*4,.75);for(let i=0;i<3;i++){const a=m.rot*1.3+i*TAU/3;if(Math.sin(time*4+i*2)>.6)gl('255,90,70',m.x+Math.cos(a)*100,m.y+Math.sin(a)*100,10,.9)}}
  if(m.hit>0||m.shimmer>0){const a=Math.max(m.hit,m.shimmer||0);c.globalAlpha=a*2;c.strokeStyle=`rgba(${col},.8)`;c.lineWidth=3/z;c.beginPath();c.arc(m.x,m.y,112,0,TAU);c.stroke();c.lineWidth=1/z;for(let i=0;i<12;i++){const aa=i*TAU/12+time;c.beginPath();c.arc(m.x,m.y,112,aa,aa+.2);c.stroke()}m.shimmer=Math.max(0,(m.shimmer||0)-.02)}
  c.globalCompositeOperation='source-over';c.globalAlpha=1;
  if(w.i===0&&G.sel==='ms'&&!G.demo){c.strokeStyle='rgba(143,211,255,.85)';c.lineWidth=2/z;c.setLineDash([10/z,8/z]);c.beginPath();c.arc(m.x,m.y,124,time*.3,time*.3+TAU);c.stroke();
    c.strokeStyle='rgba(79,209,139,.45)';c.beginPath();c.arc(m.x,m.y,MS.rep,0,TAU);c.stroke();c.strokeStyle='rgba(255,140,100,.35)';c.beginPath();c.arc(m.x,m.y,MS.mr,0,TAU);c.stroke();c.setLineDash([]);
    if(m.moving){c.strokeStyle='rgba(143,211,255,.5)';c.beginPath();c.moveTo(m.x,m.y);c.lineTo(m.tx,m.ty);c.stroke()}}
  if(m.heal){c.globalCompositeOperation='lighter';c.strokeStyle=`rgba(79,209,139,${.3+.25*Math.sin(time*10)})`;c.lineWidth=2.5/z;c.beginPath();c.moveTo(m.x,m.y);c.lineTo(m.heal.x,m.heal.y);c.stroke();gl('79,209,139',m.heal.x,m.heal.y,14,.5);c.globalCompositeOperation='source-over';c.globalAlpha=1}
  if(!G.demo){hpBar(m.x,m.y-132,160,m.hp/m.max,z);if(z>.12)label('MOTHERSHIP',m.x,m.y-138,z,w.col,12,700)}}
function drawShip(s,z){if(D3)return v3Ship(s,z);const u=U[s.type],L=u.len,w=G.worlds[s.w],q=w.sq[s.sq];
  if(L*z<5){c.fillStyle=w.col;const r=Math.max(2.2/z,L*.3);c.beginPath();c.moveTo(s.x+Math.cos(s.h)*r*1.5,s.y+Math.sin(s.h)*r*1.5);c.lineTo(s.x+Math.cos(s.h+2.4)*r,s.y+Math.sin(s.h+2.4)*r);c.lineTo(s.x+Math.cos(s.h-2.4)*r,s.y+Math.sin(s.h-2.4)*r);c.fill();return}
  const sp=shipSprite(s.type,w.race,w.col,skinName(w)),eng=engOf(w.race,w.col,skinName(w)),ch=Math.cos(s.h),sh=Math.sin(s.h);
  const lod=L*z<13||(G.ships.length>500&&L*z<20);
  if(u.uniq)uniqAura(s,L,z,w);
  if(lod){c.save();c.translate(s.x,s.y);c.rotate(s.h);c.drawImage(sp.img,-sp.w/2,-sp.w/2,sp.w,sp.w);c.restore();if(s.aim>0||s.hit>0){}else{if(!G.demo&&s.hp<u.hp*.6&&L*z>7)hpBar(s.x,s.y-L*.62-8/z,Math.max(L,18),s.hp/u.hp,z);return}}
  if(!lod){engineTrail(s,u,w,L,z,q.burnT>0?1.6:1);raceFX(s,u,w,L,z)}
  if(!lod){c.globalCompositeOperation='lighter';const burn=q.burnT>0?1.9:1,f=(s.moving?1:.45)*burn*(1+Math.sin(time*40+s.id)*.08);
  const nz=s.type==='flag'?4:s.type==='cruiser'?3:2,bx=s.x-ch*L*.52,by=s.y-sh*L*.52;
  c.save();c.translate(bx,by);c.rotate(s.h);c.scale(1+f*1.4,1);c.globalAlpha=.8;const er=L*.2*Math.min(1.4,.6+f*.5);c.drawImage(glow(eng),-er,-er,er*2,er*2);c.restore();
  if(s.moving&&Q().glow){c.globalAlpha=.35*burn;c.strokeStyle=`rgba(${eng},.5)`;c.lineWidth=L*.08;c.beginPath();c.moveTo(bx,by);c.lineTo(bx-ch*L*.9*burn,by-sh*L*.9*burn);c.stroke()}
  c.globalCompositeOperation='source-over';c.globalAlpha=1}
  c.save();c.translate(s.x,s.y);c.rotate(s.h);if(!lod){c.drawImage(sp.img,-sp.w/2,-sp.w/2,sp.w,sp.w);shipFX(s,u,w,q,L,z,sp);if(w.race==='Terra')searchlight(s,u,L,z)}
  if(s.hit>0){c.globalCompositeOperation='lighter';c.globalAlpha=s.hit*2.2;c.drawImage(sp.img,-sp.w/2,-sp.w/2,sp.w,sp.w)}
  if(q.hold&&u.arc==='side'){c.globalCompositeOperation='lighter';const a=.3+q.charge*.7*(q.charge>=1?.75+.25*Math.sin(time*12):1);c.globalAlpha=a;c.strokeStyle='rgba(255,236,190,.9)';c.lineWidth=1.2+q.charge*2.2;
    c.beginPath();c.moveTo(-L*.36,-L*.17);c.lineTo(L*.3,-L*.15);c.moveTo(-L*.36,L*.17);c.lineTo(L*.3,L*.15);c.stroke();if(q.charge>=1)for(const sy of[-1,1])c.drawImage(glow('255,236,190'),-L*.4,sy*L*.16-L*.1,L*.8,L*.2)}
  c.restore();c.globalCompositeOperation='source-over';c.globalAlpha=1;
  if(s.aim>0){const k2=1-s.aim/(s.aim0||.75);c.globalCompositeOperation='lighter';c.globalAlpha=.25+.55*k2*(.7+.3*Math.sin(time*40));c.strokeStyle=`rgba(${rgb(w.col)},1)`;c.lineWidth=(1+k2*2.5)/z;c.setLineDash([14/z,8/z]);c.beginPath();c.moveTo(s.x,s.y);c.lineTo(s.x+Math.cos(s.aimA)*(u.range+60),s.y+Math.sin(s.aimA)*(u.range+60));c.stroke();c.setLineDash([]);gl(rgb(w.col),s.x+Math.cos(s.h)*L*.5,s.y+Math.sin(s.h)*L*.5,L*.5*k2+4,.9);c.globalCompositeOperation='source-over';c.globalAlpha=1}
  if(q.braceT>0||s.shield>0){c.globalCompositeOperation='lighter';c.globalAlpha=q.braceT>0?.55:s.shield*2;c.strokeStyle=`rgba(${rgb(w.col)},.7)`;c.lineWidth=2/z;c.beginPath();c.arc(s.x,s.y,L*.72,0,TAU);c.stroke();gl(rgb(w.col),s.x,s.y,L*.8,.12);c.globalCompositeOperation='source-over';c.globalAlpha=1}
  if(!G.demo&&(s.hp<u.hp||(s.w===0&&G.sel===s.sq)))hpBar(s.x,s.y-L*.62-8/z,Math.max(L,18),s.hp/u.hp,z)}
function drawFX(z){if(D3)return;c.globalAlpha=1;
  for(const p of G.pt){if(p.k==='m'&&inView(p.x,p.y,p.r+p.gr)){const r=p.r+p.gr*(p.t/p.life),a=(1-p.t/p.life)*p.col;c.globalAlpha=a;c.drawImage(SMOKE,p.x-r,p.y-r,r*2,r*2)}
    else if(p.k==='d'&&inView(p.x,p.y)){c.globalAlpha=1-p.t/p.life;c.save();c.translate(p.x,p.y);c.rotate(p.rot);c.fillStyle='#2b313b';c.fillRect(-p.r,-p.r*.6,p.r*2,p.r*1.2);c.fillStyle=`rgba(${p.col},.6)`;c.fillRect(-p.r,-p.r*.6,p.r*.6,p.r*1.2);c.restore()}}
  c.globalCompositeOperation='lighter';
  for(const t of G.tr){const k=t.t/t.life;let x1=t.x1,y1=t.y1,x2=t.x2,y2=t.y2;
    if(t.k&&t.k!==4){const hd=Math.min(1,k/.55),tl=Math.max(0,(k-.25)/.75);x1=t.x1+(t.x2-t.x1)*tl;y1=t.y1+(t.y2-t.y1)*tl;x2=t.x1+(t.x2-t.x1)*hd;y2=t.y1+(t.y2-t.y1)*hd}
    if(!inView(x2,y2,60)&&!inView(x1,y1,60)&&t.k!==4)continue;const a=t.k&&t.k!==4?1:t.k===4?Math.pow(1-k,1.5):1-k,tw=t.k===4?t.w*(1-k*.5):t.w;
    if(Q().glow){c.globalAlpha=a*.3;c.strokeStyle=`rgb(${t.col})`;c.lineWidth=tw*3.2/Math.sqrt(z);c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()}
    c.globalAlpha=a;c.strokeStyle=`rgba(${mixc(t.col.split(',').map(Number),[255,255,255],.55).map(v=>v|0).join(',')},1)`;c.lineWidth=tw/Math.sqrt(z);c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();
    if(t.k===3&&k<.6)gl(t.col,x2,y2,14,.9)}
  for(const p of G.mis){if(!inView(p.x,p.y,80)||(G.fog&&foe(p.w,0)&&!seen(p.x,p.y)))continue;const col=rgb(G.worlds[p.w].col);c.globalAlpha=.6;c.strokeStyle=`rgba(${col},.6)`;c.lineWidth=2.5/Math.sqrt(z);c.beginPath();for(let i=0;i<p.trail.length;i+=2)i?c.lineTo(p.trail[i],p.trail[i+1]):c.moveTo(p.trail[i],p.trail[i+1]);c.stroke();gl('255,240,220',p.x,p.y,9,.95);gl(col,p.x,p.y,18,.5)}
  for(const p of G.pt){if(p.k==='m'||p.k==='d')continue;if(!inView(p.x,p.y,(p.r||0)+(p.gr||0)))continue;const k=p.t/p.life;
    if(p.k==='fl')gl(p.col,p.x,p.y,p.r*(1+k*.5),(1-k)*(SET.calm?.4:1.1));
    else if(p.k==='lf'){c.globalAlpha=(1-k)*.85;const g=glow(p.col),w2=p.r*(6+k*4),h2=p.r*.35*(1-k*.5);c.drawImage(g,p.x-w2,p.y-h2,w2*2,h2*2);c.globalAlpha=(1-k)*.5;c.drawImage(g,p.x-h2*1.5,p.y-w2*.35,h2*3,w2*.7)}
    else if(p.k==='f'){const col=k<.25?'255,236,190':k<.6?p.col:'200,70,30';gl(col,p.x,p.y,p.r+(p.gr||0)*k,(1-k)*.9)}
    else if(p.k==='s'){c.globalAlpha=1-k;c.strokeStyle=`rgba(${p.col},1)`;c.lineWidth=p.r/Math.sqrt(z);c.beginPath();c.moveTo(p.x,p.y);c.lineTo(p.x-p.vx*.04,p.y-p.vy*.04);c.stroke()}
    else if(p.k==='rg'){c.globalAlpha=(1-k)*.8;c.strokeStyle=`rgba(${p.col},1)`;c.lineWidth=(1-k)*6/Math.sqrt(z)+1/z;c.beginPath();c.arc(p.x,p.y,p.r+p.gr*Math.sqrt(k),0,TAU);c.stroke()}}
  c.globalCompositeOperation='source-over';c.globalAlpha=1}
function mini(){const cp=COMPACT,pt=cp&&VH>VW;const m=pt?Math.min(VW*.3,130):cp?Math.min(VH*.34,VW*.16,150):Math.min(VH*.3,VW*.17),x0=pt?VW-m-8:cp?8:12,y0=pt?Math.min(VH*.22,120):VH-m-(cp?8:12),S=m/(G.B*2);return{m,x0,y0,S}}
/* ---- fog of war ---- */
const FOGCELL=200;let FOGC=null;
function fogUpdate(){if(!SET.fog||G.demo){G.fog=null;return}if(G.fog&&G.t-G.fog.t<.2)return;const me=G.worlds[0],src=[],seen=new Set();
  for(const s of G.ships)if(!foe(s.w,0)){const k=Math.floor(s.x/300)+','+Math.floor(s.y/300);if(seen.has(k))continue;seen.add(k);src.push([s.x,s.y,700])}
  for(const w of G.worlds)if(w.alive&&!foe(w.i,0))src.push([w.ms.x,w.ms.y,1050]);
  for(const m of G.mines){const c2=colOf(m);if(m.owner!=null&&!foe(m.owner,0))src.push([m.x,m.y,c2?750:560])}
  const cells=new Set();for(const[x,y,r]of src){const r2=Math.ceil(r/FOGCELL);const cx=Math.floor(x/FOGCELL),cy=Math.floor(y/FOGCELL);for(let i=-r2;i<=r2;i++)for(let j=-r2;j<=r2;j++){const dx=(cx+i+.5)*FOGCELL-x,dy=(cy+j+.5)*FOGCELL-y;if(dx*dx+dy*dy<r*r)cells.add((cx+i)*100003+(cy+j))}}
  G.fog={t:G.t,src,cells}}
const seen=(x,y)=>!G.fog||G.fog.cells.has(Math.floor(x/FOGCELL)*100003+Math.floor(y/FOGCELL));
const vis=o=>{if(G.demo)return true;if(foe(o.w,0)&&cloaked(o))return false;return!G.fog||!foe(o.w,0)||seen(o.x,o.y)};
function drawCloaked(img,w2,x,y,rot,z){c.save();c.globalAlpha=.28+.1*Math.sin(time*6+x*.01);c.translate(x,y);c.rotate(rot);c.drawImage(img,-w2/2,-w2/2,w2,w2);c.globalCompositeOperation='lighter';c.globalAlpha=.12;c.drawImage(img,-w2/2+2*Math.sin(time*9),-w2/2,w2,w2);c.restore()}
function fogDraw(cam,z){if(!G.fog)return;const sc=6,W=Math.ceil(VW/sc),H=Math.ceil(VH/sc);if(!FOGC||FOGC.width!==W||FOGC.height!==H){FOGC=cnv(W,H)}const x=FOGC.getContext('2d');x.globalCompositeOperation='source-over';x.clearRect(0,0,W,H);x.fillStyle='rgba(2,4,10,.78)';x.fillRect(0,0,W,H);
  x.globalCompositeOperation='destination-out';for(const[px,py,r]of G.fog.src){const ky=YK(),sx=((px-cam.x)*z+VW/2)/sc,sy=((py-cam.y)*z*ky+VH/2)/sc,rr=r*z/sc;if(sx<-rr||sy<-rr||sx>W+rr||sy>H+rr)continue;x.setTransform(1,0,0,ky,0,sy);const g=x.createRadialGradient(sx,0,rr*.55,sx,0,rr);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.beginPath();x.arc(sx,0,rr,0,TAU);x.fill();x.setTransform(1,0,0,1,0,0)}
  c.save();c.setTransform(DPR,0,0,DPR,0,0);c.imageSmoothingEnabled=true;c.drawImage(FOGC,0,0,VW,VH);c.restore()}
/* ---- race mothership effects ---- */
function msFX(w,m,z){const r=w.race,col=rgb(w.col),t=time;c.globalCompositeOperation='lighter';
  {const n=16;for(let i=0;i<n;i++){const ph=(t*1.6-i/n*2)%2;if(ph<0||ph>.35)continue;const a2=m.rot+i*TAU/n,rr=103;c.globalAlpha=1-ph/.35;gl(col,m.x+Math.cos(a2)*rr,m.y+Math.sin(a2)*rr,7,.9)}c.globalAlpha=1}
  if(r==='Terra'){const a=t*.8;for(const o of[0,PI]){c.globalAlpha=.05;c.fillStyle=`rgb(${col})`;c.beginPath();c.moveTo(m.x,m.y);c.arc(m.x,m.y,260,a+o,a+o+.22);c.closePath();c.fill()}}
  else if(r==='Arida'){gl('255,200,110',m.x,m.y,70+Math.sin(t*2)*8,.45);c.fillStyle='rgb(255,226,170)';for(let i=0;i<48;i++){const a=t*.35+i*TAU/48+Math.sin(i*7.3)*.2,rr=112+Math.sin(i*3.1+t)*14;c.globalAlpha=.25+.25*Math.sin(i+t*2);c.fillRect(m.x+Math.cos(a)*rr,m.y+Math.sin(a)*rr*.92,2.2,2.2)}}
  else if(r==='Acidus'){gl('140,255,60',m.x,m.y,60+Math.sin(t*3)*10,.35);for(let i=0;i<10;i++){const a=i*TAU/10+i*.7,k=((t*.5+i*.37)%1),rr=60+k*90;c.globalAlpha=(1-k)*.8;gl('170,255,80',m.x+Math.cos(a)*rr,m.y+Math.sin(a)*rr,6+k*4,.9)}}
  else if(r==='Gemma'){gl('255,140,230',m.x,m.y,46+Math.sin(t*2.4)*6,.5);for(let i=0;i<10;i++){const ph=(t*.7+i*.61)%1;if(ph>.18)continue;const a=m.rot+i*TAU/10,x=m.x+Math.cos(a)*84,y=m.y+Math.sin(a)*84,h=(t*80+i*36)%360,L=(1-ph/.18)*26;c.globalAlpha=1-ph/.18;c.strokeStyle=`hsl(${h},100%,78%)`;c.lineWidth=1.6/Math.sqrt(z);c.beginPath();c.moveTo(x-L,y);c.lineTo(x+L,y);c.moveTo(x,y-L);c.lineTo(x,y+L);c.stroke();gl('255,220,250',x,y,10,.8)}}
  else if(r==='Electrum'){gl('255,190,110',m.x,m.y,40+Math.sin(t*20)*4,.5);const rn=srng(Math.floor(t*14)+w.i*99);for(let i=0;i<6;i++){if(rn()>.45)continue;const a=m.rot+i*TAU/6,x2=m.x+Math.cos(a)*84,y2=m.y+Math.sin(a)*84;c.globalAlpha=.9;c.strokeStyle='rgba(255,236,200,1)';c.lineWidth=1.8/Math.sqrt(z);c.beginPath();c.moveTo(m.x,m.y);for(let k=1;k<7;k++){const f=k/7,o=(rn()-.5)*30;c.lineTo(m.x+(x2-m.x)*f-Math.sin(a)*o,m.y+(y2-m.y)*f+Math.cos(a)*o)}c.lineTo(x2,y2);c.stroke();gl('255,210,140',x2,y2,16,.9)}}
  else if(r==='Vulcania'){gl('255,110,40',m.x,m.y,60+Math.sin(t*2.2)*10,.55);for(let i=0;i<18;i++){const a=i*2.39996,k=((t*.28+i*.173)%1),rr=40+k*120;c.globalAlpha=(1-k);gl(k<.3?'255,230,160':'255,120,40',m.x+Math.cos(a+k*.6)*rr,m.y+Math.sin(a+k*.6)*rr,3+3*(1-k),.95)}}
  else if(r==='Procella'){gl('200,230,255',m.x,m.y,38,.35);const rn=srng(Math.floor(t*6)+w.i*7);if(rn()<.35){const a=rn()*TAU,rr=70+rn()*30;gl('255,240,170',m.x+Math.cos(a)*rr,m.y+Math.sin(a)*rr,50,.7)}c.strokeStyle='rgba(220,236,255,1)';c.lineWidth=1.2/Math.sqrt(z);for(let i=0;i<10;i++){const a=t*1.4+i*TAU/10,rr=118+Math.sin(i*5)*12;c.globalAlpha=.22;c.beginPath();c.arc(m.x,m.y,rr,a,a+.5);c.stroke()}}
  else if(r==='Gelida'){const p=.5+.5*Math.sin(t*1.6);c.globalAlpha=.25+.2*p;c.strokeStyle='rgba(200,180,255,1)';c.lineWidth=3/Math.sqrt(z);c.beginPath();c.arc(m.x,m.y,118+p*10,0,TAU);c.stroke();gl('200,190,255',m.x,m.y,50,.4);c.fillStyle='#fff';for(let i=0;i<40;i++){const a=t*.12*(i%2?1:-1)+i*2.4,rr=70+(i*37%80);c.globalAlpha=.35+.45*Math.max(0,Math.sin(t*3+i));c.fillRect(m.x+Math.cos(a)*rr,m.y+Math.sin(a)*rr,1.8,1.8)}}
  c.globalCompositeOperation='source-over';c.globalAlpha=1}
function rankGlyph(r,x,y,z){c.beginPath();
  if(r==='Terra'){c.moveTo(x-z*.6,y+z*.3);c.lineTo(x,y-z*.3);c.lineTo(x+z*.6,y+z*.3);c.stroke();return}
  if(r==='Arida'){c.moveTo(x,y-z*.55);c.lineTo(x+z*.6,y+z*.45);c.lineTo(x-z*.6,y+z*.45);c.closePath();c.stroke();return}
  if(r==='Acidus'){c.moveTo(x,y-z*.6);c.quadraticCurveTo(x+z*.6,y+z*.1,x,y+z*.5);c.quadraticCurveTo(x-z*.6,y+z*.1,x,y-z*.6);c.fill();return}
  if(r==='Gemma'){c.moveTo(x,y-z*.6);c.lineTo(x+z*.45,y);c.lineTo(x,y+z*.6);c.lineTo(x-z*.45,y);c.closePath();c.fill();return}
  if(r==='Electrum'){c.moveTo(x+z*.2,y-z*.6);c.lineTo(x-z*.3,y+z*.05);c.lineTo(x+z*.1,y+z*.05);c.lineTo(x-z*.2,y+z*.6);c.stroke();return}
  if(r==='Vulcania'){c.moveTo(x,y-z*.65);c.quadraticCurveTo(x+z*.55,y,x+z*.2,y+z*.5);c.quadraticCurveTo(x,y+z*.15,x-z*.2,y+z*.5);c.quadraticCurveTo(x-z*.55,y,x,y-z*.65);c.fill();return}
  if(r==='Procella'){for(let t=0;t<=1;t+=.08){const a=t*TAU*1.4,rr=z*.6*t,px=x+Math.cos(a)*rr,py=y+Math.sin(a)*rr;t?c.lineTo(px,py):c.moveTo(px,py)}c.stroke();return}
  if(r==='Gelida'){for(let i=0;i<3;i++){const a=i*PI/3;c.moveTo(x-Math.cos(a)*z*.6,y-Math.sin(a)*z*.6);c.lineTo(x+Math.cos(a)*z*.6,y+Math.sin(a)*z*.6)}c.stroke();return}
  c.moveTo(x-z*.6,y+z*.3);c.lineTo(x,y-z*.3);c.lineTo(x+z*.6,y+z*.3);c.stroke()}
function shipStatus(s,z){if(D3)return;const L=U[s.type].len;
  if(s.capHit>0||s.zdefT>0){c.globalCompositeOperation='lighter';if(s.capHit>0){gl('120,200,255',s.x,s.y,L*.8,.55*Math.min(1,s.capHit/.3));c.strokeStyle=`rgba(150,220,255,${.6*Math.min(1,s.capHit/.3)})`;c.lineWidth=1.5/z;c.beginPath();c.arc(s.x,s.y,L*.62,0,TAU);c.stroke()}if(s.zdefT>0)gl(G.worlds[s.w].race==='Vulcania'?'255,170,90':'150,255,110',s.x,s.y,L*.7,.22);c.globalCompositeOperation='source-over'}
  if(s.shockT>0&&(SET.calm||Math.sin(time*40+s.id*3)>.2)){c.globalCompositeOperation='lighter';c.strokeStyle='rgba(170,225,255,.85)';c.lineWidth=1.2/z;c.beginPath();let px=s.x-L*.4,py=s.y;c.moveTo(px,py);for(let i=1;i<=4;i++){px=s.x-L*.4+L*.8*i/4;py=s.y+(R()-.5)*L*.6;c.lineTo(px,py)}c.stroke();c.globalCompositeOperation='source-over'}
  if(s.frozT>0||s.empT>0){c.globalCompositeOperation='lighter';if(s.frozT>0)gl('200,240,255',s.x,s.y,L*.8,.55);if(s.empT>0&&Math.sin(time*30+s.id)>.3)gl('140,220,255',s.x+(R()-.5)*L*.6,s.y+(R()-.5)*L*.6,L*.3,.7);c.globalCompositeOperation='source-over'}
  if(s.boostT>0||s.acid>0||s.slowT>0||s.gasT>0){c.globalCompositeOperation='lighter';if(s.boostT>0)gl('255,214,120',s.x-Math.cos(s.h)*L*.6,s.y-Math.sin(s.h)*L*.6,L*.55,.6);if(s.acid>0)gl('150,255,60',s.x,s.y,L*.35,.35);if(s.slowT>0||s.gasT>0)gl('170,220,255',s.x,s.y,L*.45,.3);c.globalCompositeOperation='source-over'}
  if(s.rank>0&&L*z>9){const x0=s.x-L*.5,y0=s.y+L*.5+6/z,sz=4/z,rc=G.worlds[s.w].race;c.strokeStyle=c.fillStyle=s.rank>=5?'#ffd27f':'#e6c07a';c.lineWidth=1.3/z;for(let i=0;i<s.rank;i++)rankGlyph(rc,x0+i*sz*1.6+sz*.6,y0-sz*.3,sz)
    if(s.rank>=3&&s.call&&z>.45){c.font=`600 ${11/z}px Inter,system-ui,sans-serif`;c.fillStyle='rgba(255,226,160,.85)';c.textAlign='left';c.fillText(s.call,x0+s.rank*sz*1.6+3/z,y0+1/z)}}}
function drawEvents(z,top){const E=G.ev;if(!E)return;
  if(!top){for(const [arr,warn] of[[E.bh,0],[E.bhWarn,1]]){if(!arr)continue;for(const h of arr){if(!inView(h.x,h.y,260)||(D3&&!warn))continue;
      if(warn){c.globalAlpha=.4+.3*Math.sin(time*6);c.strokeStyle='rgb(181,140,255)';c.lineWidth=2.5/Math.sqrt(z);c.setLineDash([16,12]);c.lineDashOffset=time*30;c.beginPath();c.arc(h.x,h.y,150,0,TAU);c.stroke();c.setLineDash([]);c.globalAlpha=1;continue}
      c.globalCompositeOperation='lighter';gl('150,110,255',h.x,h.y,420,.28);gl('255,170,90',h.x,h.y,210,.4);
      for(let i=0;i<6;i++){const r=110+i*22;c.globalAlpha=.6-i*.08;c.strokeStyle=i%2?'rgb(190,150,255)':'rgb(255,200,140)';c.lineWidth=(10-i*1.2)/Math.sqrt(z);c.beginPath();c.ellipse(h.x,h.y,r,r*.8,time*(1.1-i*.15)+i,0,TAU*(.55+i*.06));c.stroke()}
      for(let i=0;i<24;i++){const a=time*(1.6-(i%4)*.25)+i*2.4,r=100+(i*37%110);c.globalAlpha=.6;gl('255,220,180',h.x+Math.cos(a)*r,h.y+Math.sin(a)*r*.8,5,.9)}
      c.globalCompositeOperation='source-over';c.globalAlpha=1;const g=c.createRadialGradient(h.x,h.y,10,h.x,h.y,100);g.addColorStop(0,'#000');g.addColorStop(.75,'rgba(0,0,0,.95)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.beginPath();c.arc(h.x,h.y,100,0,TAU);c.fill()}}
    for(const C of E.comets)if(C.warn>0){const k=C.warn/5;c.globalAlpha=(.35+.4*Math.abs(Math.sin(time*(10-k*6))));c.strokeStyle='rgb(255,90,70)';c.lineWidth=Math.max(2,90*z)/z;c.globalAlpha*=.18;c.beginPath();c.moveTo(C.x0,C.y0);c.lineTo(C.x1,C.y1);c.stroke();c.globalAlpha=.8;c.lineWidth=2/z;c.setLineDash([22/z,14/z]);c.lineDashOffset=-time*200/z;c.beginPath();c.moveTo(C.x0,C.y0);c.lineTo(C.x1,C.y1);c.stroke();c.setLineDash([]);c.globalAlpha=1}
    return}
  if(D3)return;for(const C of E.comets)if(C.warn<=0){const hx=C.x0+(C.x1-C.x0)*C.p,hy=C.y0+(C.y1-C.y0)*C.p,a=Math.atan2(C.y1-C.y0,C.x1-C.x0);if(!inView(hx,hy,900))continue;c.globalCompositeOperation='lighter';
    for(let i=0;i<22;i++){const d=i*70;gl(i<4?'255,240,210':i<10?'255,160,90':'200,110,255',hx-Math.cos(a)*d,hy-Math.sin(a)*d,(110-i*4),.9-i*.038)}gl('255,255,255',hx,hy,60,1);gl('180,220,255',hx,hy,150,.35);c.globalCompositeOperation='source-over';
    if(R()<.6)P({k:'s',x:hx,y:hy,vx:-Math.cos(a)*300+(R()-.5)*200,vy:-Math.sin(a)*300+(R()-.5)*200,r:2,life:.5,t:0,col:'255,180,110'})}}
function drawZones(z){if(D3)return;
  if(G.zones)for(const Z of G.zones){if(!inView(Z.x,Z.y,Z.r)||(G.fog&&foe(Z.w,0)&&!seen(Z.x,Z.y)))continue;const k=Z.t/Z.life,fa=Math.min(1,Z.t*3,(Z.life-Z.t)*1.5);
    if(Z.k==='gasl'){c.save();c.lineCap='round';c.globalCompositeOperation='lighter';for(const[w2,al]of[[Z.wd*2.4,.07],[Z.wd*1.6,.1],[Z.wd*.8,.12]]){c.globalAlpha=al*fa;c.strokeStyle='rgb(255,40,60)';c.lineWidth=w2;c.beginPath();c.moveTo(Z.x0,Z.y0);c.lineTo(Z.x1,Z.y1);c.stroke()}
      for(let i=0;i<16;i++){const f=((i/16)+time*.05)%1,px=Z.x0+(Z.x1-Z.x0)*f,py=Z.y0+(Z.y1-Z.y0)*f,o=Math.sin(time*2+i*1.7)*Z.wd*.5;c.globalAlpha=.16*fa;gl('255,70,80',px-Math.sin(Z.a)*o,py+Math.cos(Z.a)*o,Z.wd*.9,.5)}c.restore();c.globalAlpha=1;continue}
    if(Z.k==='lava'){c.globalCompositeOperation='lighter';gl(k<.6?'255,140,50':'200,70,30',Z.x,Z.y,Z.r*1.5,.75*fa);gl('255,230,160',Z.x,Z.y,Z.r*.5,.5*fa*(1-k));c.globalCompositeOperation='source-over';continue}
    const col=Z.k==='gas'?'150,230,70':'190,210,235';c.globalAlpha=.07*fa;c.fillStyle=`rgb(${col})`;c.beginPath();c.arc(Z.x,Z.y,Z.r,0,TAU);c.fill();
    c.globalAlpha=.5*fa;c.strokeStyle=`rgb(${col})`;c.lineWidth=1.5/Math.sqrt(z);c.setLineDash([10,8]);c.lineDashOffset=time*(Z.k==='gas'?-12:40);c.beginPath();c.arc(Z.x,Z.y,Z.r,0,TAU);c.stroke();c.setLineDash([]);
    for(let i=0;i<10;i++){const a=time*(Z.k==='gas'?.25:1.6)+i*TAU/10,r=Z.r*(.25+(i*.37%1)*.7);c.globalAlpha=(Z.k==='gas'?.06:.25)*fa;c.beginPath();c.arc(Z.x+Math.cos(a)*r,Z.y+Math.sin(a)*r,Z.r*(Z.k==='gas'?.2:.08),0,TAU);c.fill()}
    if(Z.k==='storm'&&Math.sin(time*23+Z.x)>.85){c.globalCompositeOperation='lighter';const a=R()*TAU,r=R()*Z.r;gl('255,240,170',Z.x+Math.cos(a)*r,Z.y+Math.sin(a)*r,40,.8*fa);c.globalCompositeOperation='source-over'}
    c.globalAlpha=1}
  if(G.walls)for(const W of G.walls){if(!inView(W.c[1].x,W.c[1].y,200))continue;const fa=Math.min(1,W.t*2,(W.life-W.t)/2),hp=W.hp/900;
    for(const p of W.c){c.globalAlpha=fa;const g=c.createRadialGradient(p.x-p.r*.3,p.y-p.r*.3,2,p.x,p.y,p.r);g.addColorStop(0,'rgba(245,252,255,.95)');g.addColorStop(.6,`rgba(170,210,250,${.55+hp*.3})`);g.addColorStop(1,'rgba(90,110,200,.35)');c.fillStyle=g;
      c.beginPath();for(let i=0;i<7;i++){const a=i*TAU/7+W.a,r=p.r*(i%2?.78:1.05);i?c.lineTo(p.x+Math.cos(a)*r,p.y+Math.sin(a)*r):c.moveTo(p.x+Math.cos(a)*r,p.y+Math.sin(a)*r)}c.closePath();c.fill();c.strokeStyle='rgba(230,245,255,.8)';c.lineWidth=1/z;c.stroke()}
    c.globalAlpha=1}}
function draw(){if(!c)return;c.setTransform(DPR,0,0,DPR,0,0);if(D3&&G)c.clearRect(0,0,VW,VH);else{c.fillStyle='#03050a';c.fillRect(0,0,VW,VH)}if(!G)return;G._pr=0;fogUpdate();const cam=G.cam,z=cam.z;
  if(!D3)drawBG(cam,z);const yk=YK();
  const shx=RM?0:(R()-.5)*G.shake,shy=RM?0:(R()-.5)*G.shake;
  c.setTransform(DPR*z,0,0,DPR*z*yk,DPR*(VW/2-cam.x*z+shx),DPR*(VH/2-cam.y*z*yk+shy));
  G.view={x0:cam.x-VW/2/z-60,x1:cam.x+VW/2/z+60,y0:cam.y-VH/2/z/yk-60,y1:cam.y+VH/2/z/yk+60};if(D3)v3Frame(shx,shy);
  c.strokeStyle='rgba(143,211,255,.1)';c.lineWidth=2/z;c.strokeRect(-G.B,-G.B,G.B*2,G.B*2);
  c.globalCompositeOperation='lighter';
  if(!D3)for(const w of G.worlds){if(!w.alive)continue;const p=w.planet,m=w.ms,col=rgb(w.col),hid=cloaked(m)&&!G.demo;if(hid&&foe(w.i,0))continue;const lines=[[p,m]];for(const mn of G.mines)if(mn.owner===w.i)lines.push([mn,m]);
    for(const[a,b]of lines){if(!inView((a.x+b.x)/2,(a.y+b.y)/2,hyp(a.x-b.x,a.y-b.y)/2+50))continue;c.globalAlpha=hid?.05:.16;c.strokeStyle=`rgb(${col})`;c.lineWidth=3/z;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();
      const d=hyp(a.x-b.x,a.y-b.y),n=Math.max(2,Math.floor(d/160));for(let k=0;k<n;k++){const t=((time*.22+k/n)%1);gl(col,a.x+(b.x-a.x)*t,a.y+(b.y-a.y)*t,10/Math.sqrt(z),hid?.2:.7)}}}
  c.globalCompositeOperation='source-over';c.globalAlpha=1;
  for(const w of G.worlds)if(inView(w.planet.x,w.planet.y,typeof HG==='undefined'?330:HG.r+60))drawPlanet(w,z);for(const m of G.mines)if(inView(m.x,m.y,m.ring))drawMine(m,z);
  drawZones(z);drawEvents(z,0);drawSW(z);
  const me=G.worlds[0];
  if(!G.demo&&G.sel==='units'&&G.selU)for(const s of G.selU){if(s.hp<=0)continue;c.strokeStyle='rgba(143,211,255,.95)';c.lineWidth=1.6/z;c.beginPath();c.arc(s.x,s.y,U[s.type].len*.62+4/z,0,TAU);c.stroke()}
  if(!G.demo)me.sq.forEach((q,k)=>{if(q.dead)return;const n=G.ships.filter(s=>s.w===0&&s.sq===k).length,sel=G.sel===k;if(!me.alive)return;
    if(sel){c.strokeStyle=me.col;c.lineWidth=2/z;c.setLineDash([8/z,6/z]);c.beginPath();c.arc(q.x,q.y,28,time,time+TAU);c.stroke();c.setLineDash([]);
      c.globalCompositeOperation='lighter';gl(rgb(me.col),q.x,q.y,40,.25);c.globalCompositeOperation='source-over';c.globalAlpha=1;
      c.beginPath();c.moveTo(q.x+Math.cos(q.f)*34,q.y+Math.sin(q.f)*34);c.lineTo(q.x+Math.cos(q.f)*90,q.y+Math.sin(q.f)*90);c.stroke();
      c.fillStyle=me.col;poly([[q.x+Math.cos(q.f)*102,q.y+Math.sin(q.f)*102],[q.x+Math.cos(q.f+2.7)*14+Math.cos(q.f)*90,q.y+Math.sin(q.f+2.7)*14+Math.sin(q.f)*90],[q.x+Math.cos(q.f-2.7)*14+Math.cos(q.f)*90,q.y+Math.sin(q.f-2.7)*14+Math.sin(q.f)*90]]);c.fill();
      c.globalAlpha=.4;for(const s of G.ships)if(s.w===0&&s.sq===k){c.beginPath();c.arc(s.slot.x,s.slot.y,3/z+2,0,TAU);c.fill()}c.globalAlpha=1}
    if(z>.2)label(`${q.n} · ${n}${q.brokenT>0?' · BROKEN':q.reformT>0?' · REFORMING':!q.act&&n>1?' · SCATTERED':q.hold?' · HOLD '+Math.round(q.charge*100)+'%':''}${q.lockF?' · locked':''}`,q.x-Math.cos(q.f)*150,q.y-Math.sin(q.f)*150+(k-1)*20/z,z,q.brokenT>0?'#ff8a7a':sel?'#fff':n?me.col:'rgba(160,175,195,.6)')});
  for(const w of G.worlds)if(w.alive&&(w.i!==0||G.demo))w.sq.forEach(q=>{if(q.brokenT>0&&z>.2&&inView(q.x,q.y)&&(!G.fog||!foe(w.i,0)||seen(q.x,q.y)))label('BROKEN',q.x,q.y-120,z,w.col,13,700)});
  for(const w of G.worlds)if(w.alive&&inView(w.ms.x,w.ms.y,MS.shR)&&vis(w.ms)){if(!D3&&cloaked(w.ms)&&!G.demo){const sp=msSprites(w.race,w.col,skinName(w));drawCloaked(sp.ring,sp.w,w.ms.x,w.ms.y,w.ms.rot,z);drawCloaked(sp.core,sp.w,w.ms.x,w.ms.y,-w.ms.rot*.5,z)}else drawMS(w,z);
    if(!D3&&w.ms.shieldT>0){const m=w.ms,k=Math.min(1,w.ms.shieldT/2,(MS.shT-w.ms.shieldT)/.6+.2),col=rgb(w.col);c.globalCompositeOperation='lighter';c.globalAlpha=.08*k;c.fillStyle=`rgb(${col})`;c.beginPath();c.arc(m.x,m.y,MS.shR,0,TAU);c.fill();c.globalAlpha=.5*k;c.strokeStyle=`rgb(${col})`;c.lineWidth=2/Math.sqrt(z);c.setLineDash([18,10]);c.lineDashOffset=-time*30;c.beginPath();c.arc(m.x,m.y,MS.shR,0,TAU);c.stroke();c.setLineDash([]);gl(col,m.x,m.y,m.r*1.6,.35*k);c.globalCompositeOperation='source-over';c.globalAlpha=1}}
  for(const s of G.ships)if(inView(s.x,s.y,50)&&vis(s)){if(!D3&&cloaked(s)&&!G.demo){const w=G.worlds[s.w],sp=shipSprite(s.type,w.race,w.col,skinName(w));drawCloaked(sp.img,sp.w,s.x,s.y,s.h,z)}else{drawShip(s,z);if(s.shHit>0){s.shHit-=1/60;if(!D3)gl(rgb(G.worlds[s.w].col),s.x,s.y,U[s.type].len*.9,.5)}shipStatus(s,z)}}
  for(const s of G.ships)if(s.type==='flag'&&s.healing&&vis(s)&&!cloaked(s)&&inView(s.x,s.y,FLAG.r)){c.globalCompositeOperation='lighter';c.globalAlpha=.16+.06*Math.sin(time*3);c.strokeStyle='rgb(79,209,139)';c.lineWidth=2/z;c.setLineDash([14/z,10/z]);c.lineDashOffset=-time*20;c.beginPath();c.arc(s.x,s.y,FLAG.r,0,TAU);c.stroke();c.setLineDash([]);c.globalCompositeOperation='source-over';c.globalAlpha=1}
  drawFX(z);drawEvents(z,1);c.save();fogDraw(cam,z);c.restore();if(flareOn()){c.save();c.setTransform(DPR,0,0,DPR,0,0);c.globalCompositeOperation='lighter';c.fillStyle=`rgba(255,150,60,${SET.calm?.07:.07+.04*Math.sin(time*5)})`;c.fillRect(0,0,VW,VH);c.restore()}
  if(G.ping){const p=G.ping;c.strokeStyle=`rgba(143,211,255,${1-p.t/.8})`;c.lineWidth=2/z;c.beginPath();c.arc(p.x,p.y,10+p.t*40,0,TAU);c.stroke()}
  if(gest&&gest.type==='order'&&typeof G.sel==='number'){const q=me.sq[G.sel],f=gest.drag?gest.f:q.f,tq={...q,x:gest.wx,y:gest.wy};
    const pts=slotCalc(tq,G.ships.filter(s=>s.w===0&&s.sq===G.sel),f);
    for(const[s,p,h]of pts){if(D3){c.lineWidth=1.5/z;v3Ghost(s,p.x,p.y,h,me.col);continue}const sp=shipSprite(s.type,me.race,me.col,skinName(me));c.save();c.translate(p.x,p.y);c.rotate(h);c.globalAlpha=.4;c.drawImage(sp.img,-sp.w/2,-sp.w/2,sp.w,sp.w);c.restore()}c.globalAlpha=1;
    c.strokeStyle='rgba(143,211,255,.85)';c.fillStyle='rgba(143,211,255,.85)';c.lineWidth=2/z;
    if(gest.drag){c.beginPath();c.moveTo(gest.wx,gest.wy);const ex=gest.wx+Math.cos(f)*160,ey=gest.wy+Math.sin(f)*160;c.lineTo(ex,ey);c.stroke();poly([[ex+Math.cos(f)*18,ey+Math.sin(f)*18],[ex+Math.cos(f+2.5)*14,ey+Math.sin(f+2.5)*14],[ex+Math.cos(f-2.5)*14,ey+Math.sin(f-2.5)*14]]);c.fill()}}
  if(gest&&gest.type==='order'&&G.sel==='ms'){c.strokeStyle='rgba(143,211,255,.7)';c.lineWidth=2/z;c.setLineDash([8/z,8/z]);c.beginPath();c.moveTo(me.ms.x,me.ms.y);c.lineTo(gest.wx,gest.wy);c.stroke();c.setLineDash([]);c.beginPath();c.arc(gest.wx,gest.wy,MS.r,0,TAU);c.stroke()}
  c.setTransform(DPR,0,0,DPR,0,0);
  c.globalCompositeOperation='lighter';const nd=D3?0:Q().dust;for(let i=0;i<nd;i++){const d=DUST[i],x=((d.x*VW*2-cam.x*z*d.z*.6)%VW+VW)%VW,y=((d.y*VH*2-cam.y*z*d.z*.6)%VH+VH)%VH;c.globalAlpha=d.b*.35;c.fillStyle='#cfe2ff';c.fillRect(x,y,d.z*1.2,d.z*1.2)}
  c.globalCompositeOperation='source-over';c.globalAlpha=1;c.drawImage(vignette(VW,VH),0,0,VW,VH);if(G.box){const b=G.box;c.strokeStyle='rgba(143,211,255,.9)';c.fillStyle='rgba(143,211,255,.08)';c.lineWidth=1;c.setLineDash([5,4]);c.fillRect(Math.min(b.sx,b.ex),Math.min(b.sy,b.ey),Math.abs(b.ex-b.sx),Math.abs(b.ey-b.sy));c.strokeRect(Math.min(b.sx,b.ex)+.5,Math.min(b.sy,b.ey)+.5,Math.abs(b.ex-b.sx),Math.abs(b.ey-b.sy));c.setLineDash([])}
  if(G.demo)return;
  if(me.alive){const bins={};query(me.ms.x,me.ms.y,1700,s=>{if(!foe(s.w,0)||hyp(s.x-me.ms.x,s.y-me.ms.y)>1700||!vis(s))return;const sx=(s.x-cam.x)*z+VW/2,sy=(s.y-cam.y)*z*yk+VH/2;if(sx>0&&sx<VW&&sy>0&&sy<VH)return;
      const a=Math.atan2(sy-VH/2,sx-VW/2),k=Math.round(a/(PI/8));bins[k]=(bins[k]||0)+1});
    c.font=`600 14px ${FONT}`;c.textAlign='center';for(const k in bins){const a=k*PI/8,rx=VW/2-40,ry=VH/2-40,t=Math.min(rx/Math.abs(Math.cos(a)||1e-6),ry/Math.abs(Math.sin(a)||1e-6)),x=VW/2+Math.cos(a)*t,y=VH/2+Math.sin(a)*t;
      c.save();c.translate(x,y);c.rotate(a);c.fillStyle='#ff5a4f';c.shadowColor='#ff5a4f';c.shadowBlur=10;poly([[14,0],[-6,-10],[-6,10]]);c.fill();c.restore();c.fillStyle='#ffb3ad';c.fillText(bins[k],x-Math.cos(a)*22,y-Math.sin(a)*22+5)}}
  const{m,x0,y0,S}=mini();c.fillStyle='rgba(6,10,17,.9)';c.fillRect(x0,y0,m,m);c.strokeStyle='rgba(143,211,255,.35)';c.lineWidth=1;c.strokeRect(x0+.5,y0+.5,m-1,m-1);
  c.strokeStyle='rgba(143,211,255,.8)';c.lineWidth=2;[[x0,y0,1,1],[x0+m,y0+m,-1,-1]].forEach(([x,y,a,b])=>{c.beginPath();c.moveTo(x,y+b*10);c.lineTo(x,y);c.lineTo(x+a*10,y);c.stroke()});
  const MX=x=>x0+m/2+x*S,MY=y=>y0+m/2+y*S;
  for(const w of G.worlds){c.fillStyle=w.alive?w.col:'#444b55';c.globalAlpha=.6;c.beginPath();c.arc(MX(w.planet.x),MY(w.planet.y),Math.max(3,w.planet.r*S),0,TAU);c.fill();c.globalAlpha=1;if(w.alive&&vis(w.ms))c.fillRect(MX(w.ms.x)-3,MY(w.ms.y)-3,6,6)}
  for(const mn of G.mines){c.fillStyle=mn.owner!=null?G.worlds[mn.owner].col:mn.rich>1?'#ffd27f':'#8a8172';c.beginPath();c.arc(MX(mn.x),MY(mn.y),mn.rich>1?4.5:2.5,0,TAU);c.fill();if(mn.rich>1){c.strokeStyle='#ffd27f';c.lineWidth=1;c.beginPath();c.arc(MX(mn.x),MY(mn.y),7,0,TAU);c.stroke()}}
  for(const s of G.ships){if(!vis(s))continue;c.fillStyle=G.worlds[s.w].col;c.fillRect(MX(s.x)-1,MY(s.y)-1,2,2)}
  if(G.ev){for(const h of G.ev.bh){c.fillStyle='#b58cff';c.beginPath();c.arc(MX(h.x),MY(h.y),3.5,0,TAU);c.fill()}for(const C of G.ev.comets)if(C.warn>0){c.strokeStyle='rgba(255,90,70,.9)';c.lineWidth=1.5;c.beginPath();c.moveTo(MX(C.x0),MY(C.y0));c.lineTo(MX(C.x1),MY(C.y1));c.stroke()}}
  if(G.alerts)for(const a of G.alerts){const k=(G.t-a.t)%1.2/1.2;if(G.t-a.t>6)continue;c.strokeStyle=`rgba(255,90,79,${1-k})`;c.lineWidth=2;c.beginPath();c.arc(MX(a.x),MY(a.y),4+k*18,0,TAU);c.stroke()}
  if(G.fog){c.fillStyle='rgba(2,4,10,.45)';c.fillRect(x0,y0,m,m);c.globalCompositeOperation='lighter';c.fillStyle='rgba(143,211,255,.07)';for(const[px,py,r]of G.fog.src){c.beginPath();c.arc(MX(px),MY(py),r*S,0,TAU);c.fill()}c.globalCompositeOperation='source-over'}
  c.strokeStyle='rgba(227,235,245,.8)';c.strokeRect(MX(cam.x-VW/2/z),MY(cam.y-VH/2/z/yk),VW/z*S,VH/z/yk*S)}
function pickFocus(snap){const hot=G.hot&&G.t-G.hot.t<4?G.hot:null;let f=hot;if(!f){const sh=G.ships[Math.floor(R()*G.ships.length)];f=sh?{x:sh.x,y:sh.y}:G.worlds[0].ms}
  G.focus={x:f.x,y:f.y};G.focusT=5+R()*3;G.zt=.5+R()*.35;if(snap){G.cam.x=f.x;G.cam.y=f.y}}

/* v1.4.1 premium: gilded filigree ring on motherships, regal aura and name plate on unique units */
function goldRing(x0,y0,r,rot,z,col){c.save();c.translate(x0,y0);c.rotate(rot);c.globalCompositeOperation='lighter';
  c.strokeStyle='rgba(255,214,140,.38)';c.lineWidth=1.6/z;c.beginPath();c.arc(0,0,r,0,TAU);c.stroke();
  c.strokeStyle='rgba(255,236,190,.22)';c.lineWidth=.8/z;c.beginPath();c.arc(0,0,r+7,0,TAU);c.stroke();
  c.fillStyle='rgba(255,220,150,.55)';for(let i=0;i<12;i++){const a=i*TAU/12;c.save();c.rotate(a);c.translate(r+3.5,0);c.rotate(PI/4);const d=i%3?2.2:3.6;c.fillRect(-d,-d,d*2,d*2);c.restore()}
  c.strokeStyle=`rgba(${col},.28)`;c.lineWidth=1.2/z;for(let i=0;i<6;i++){const a=i*TAU/6+.26;c.beginPath();c.arc(0,0,r+3.5,a,a+.5);c.stroke()}
  c.restore();c.globalCompositeOperation='source-over'}
function uniqAura(s,L,z,w){const col=rgb(w.col),p=.5+.5*Math.sin(time*2.2+s.id),R=L*.78;c.globalCompositeOperation='lighter';
  gl(col,s.x,s.y,L*.9,.06+.04*p);
  c.save();c.translate(s.x,s.y);c.rotate(time*.5+s.id);c.strokeStyle=`rgba(255,222,160,${.32+.18*p})`;c.lineWidth=1.4/z;
  for(let i=0;i<4;i++){const a=i*TAU/4;c.beginPath();c.arc(0,0,R,a,a+1.05);c.stroke()}
  c.strokeStyle=`rgba(${col},${.35+.2*p})`;c.lineWidth=1/z;c.beginPath();c.arc(0,0,R+5/z,0,TAU);c.stroke();c.restore();
  c.globalCompositeOperation='source-over';c.globalAlpha=1;
  if(z>.55&&!G.demo){c.save();c.font=`600 ${11/z}px Cinzel,'Saira Condensed',serif`;c.textAlign='center';c.fillStyle='rgba(255,226,170,.92)';c.shadowColor='rgba(0,0,0,.8)';c.shadowBlur=4;c.fillText(U[s.type].n.toUpperCase(),s.x,s.y+R+16/z);c.restore()}}

/* v1.5: Ascended mothership crown, superweapon effects and targeting */
function ascendFX(w,m,z,col){const p=.5+.5*Math.sin(time*1.6);c.globalCompositeOperation='lighter';gl('255,214,140',m.x,m.y,MS.r*3.2,.2+.1*p);gl('255,244,220',m.x,m.y,MS.r*1.2,.16+.08*p);c.save();c.translate(m.x,m.y);c.rotate(time*.08);for(let i=0;i<12;i++){c.rotate(TAU/12);const L=230+40*Math.sin(time*1.3+i);const g=c.createLinearGradient(0,0,L,0);g.addColorStop(0,'rgba(255,226,160,0)');g.addColorStop(.45,`rgba(255,226,160,${.1+.06*p})`);g.addColorStop(1,'rgba(255,226,160,0)');c.fillStyle=g;c.beginPath();c.moveTo(MS.r,-6);c.lineTo(L,0);c.lineTo(MS.r,6);c.closePath();c.fill()}c.restore();c.globalCompositeOperation='source-over';
  goldRing(m.x,m.y,150,-m.rot*.4,z,col);c.save();c.translate(m.x,m.y);c.rotate(m.rot*.3);c.fillStyle='rgba(255,226,160,.8)';
  for(let i=0;i<8;i++){c.save();c.rotate(i*TAU/8);c.beginPath();c.moveTo(158,0);c.lineTo(184+(i%2?0:18),-8);c.lineTo(184+(i%2?0:18),8);c.closePath();c.fill();c.restore()}c.restore();
  if(m.swCd<=0&&w.i===0){c.globalCompositeOperation='lighter';c.strokeStyle=`rgba(255,230,170,${.25+.25*p})`;c.lineWidth=2/z;c.beginPath();c.arc(m.x,m.y,190,0,TAU);c.stroke();c.globalCompositeOperation='source-over'}}
function drawAllyOrders(z){if(G.demo)return;for(const w of G.worlds){const o=w.order;if(!o||!w.alive||o.k==='follow'||foe(w.i,0))continue;const col=rgb(w.col),A=w.sq[0];
  c.save();c.strokeStyle=`rgba(${col},.55)`;c.lineWidth=1.5/z;c.setLineDash([10/z,8/z]);c.lineDashOffset=-time*30/z;if(A&&!A.dead){c.beginPath();c.moveTo(A.x,A.y);c.lineTo(o.x,o.y);c.stroke()}c.setLineDash([]);
  c.translate(o.x,o.y);const s=1/Math.max(z,.25);c.strokeStyle=`rgba(${col},.95)`;c.lineWidth=2*s;c.beginPath();c.moveTo(0,0);c.lineTo(0,-34*s);c.stroke();c.fillStyle=`rgba(${col},.85)`;c.beginPath();c.moveTo(0,-34*s);c.lineTo(22*s,-27*s);c.lineTo(0,-20*s);c.closePath();c.fill();
  c.beginPath();c.arc(0,0,(o.k==='defend'?60:40)+4*Math.sin(time*3),0,TAU);c.stroke();c.font=`600 ${12*s}px Cinzel,serif`;c.textAlign='center';c.fillStyle=`rgba(${col},1)`;c.fillText(`${w.name}: ${o.k==='defend'?'DEFEND':'ATTACK'}`,0,-40*s);c.restore()}}
function drawZaps(z){if(!G.zaps||!G.zaps.length)return;G.zaps=G.zaps.filter(e=>{e.t+=1/60;if(e.t>e.life)return false;if(D3)return true;const fa=1-e.t/e.life;c.save();c.globalCompositeOperation='lighter';c.lineJoin='round';
  for(const[wd,col,al]of[[12/z,'90,170,255',.35],[5/z,'150,215,255',.8],[2/z,'255,255,255',1]]){c.strokeStyle=`rgba(${col},${al*fa})`;c.lineWidth=wd;c.beginPath();c.moveTo(e.pts[0].x,e.pts[0].y);
    for(let i=1;i<e.pts.length;i++){const a=e.pts[i-1],b=e.pts[i],n=4;for(let j=1;j<=n;j++){const f=j/n,jt=j<n?(R()-.5)*Math.min(40,hyp(b.x-a.x,b.y-a.y)*.25):0;c.lineTo(a.x+(b.x-a.x)*f-(b.y-a.y)/(hyp(b.x-a.x,b.y-a.y)||1)*jt,a.y+(b.y-a.y)*f+(b.x-a.x)/(hyp(b.x-a.x,b.y-a.y)||1)*jt)}}c.stroke()}
  for(const p of e.pts)gl('170,225,255',p.x,p.y,22,.6*fa);c.restore();return true})}
function drawReveal(z){const all=G.ships.concat(G.worlds.map(w=>w.ms));for(const e of all){if(!e||!(e.cloakT>0)||!(e.revU>G.t)||e.hp<=0||!inView(e.x,e.y,80))continue;const r=e.isMS?e.r:U[e.type].len*.5,y=e.y-r-22/z,s=1/z;
  c.save();c.translate(e.x,y);c.globalCompositeOperation='lighter';gl('230,170,255',0,0,22*s,.5);c.globalCompositeOperation='source-over';c.strokeStyle='rgba(240,200,255,.95)';c.fillStyle='rgba(40,10,60,.85)';c.lineWidth=1.6*s;
  c.beginPath();c.moveTo(-12*s,0);c.quadraticCurveTo(0,-9*s,12*s,0);c.quadraticCurveTo(0,9*s,-12*s,0);c.closePath();c.fill();c.stroke();c.fillStyle='rgba(235,180,255,1)';c.beginPath();c.arc(0,0,3.6*s,0,TAU);c.fill();c.restore()}}
/* flamethrower: a turbulent cone of fire puffs, white-hot at the nozzle, orange in the body, red and smoky at the tip */
const FIRECOL=[[0,'255,250,225'],[.18,'255,225,140'],[.45,'255,160,60'],[.75,'250,95,30'],[1,'190,45,20']];
function fireCol(k){for(let i=1;i<FIRECOL.length;i++)if(k<=FIRECOL[i][0]){const a=FIRECOL[i-1],b=FIRECOL[i],t=(k-a[0])/(b[0]-a[0]),ca=a[1].split(',').map(Number),cb=b[1].split(',').map(Number);return ca.map((v,j)=>Math.round(v+(cb[j]-v)*t)).join(',')}return FIRECOL[FIRECOL.length-1][1]}
const FCOLS=Array.from({length:12},(_,i)=>fireCol(i/11));
function drawFlames(z){if(D3)return;if(!G.flames||!G.flames.length)return;c.save();
  for(const f of G.flames){const L0=Math.min(f.v*f.t,f.d);const fade=f.hit?Math.max(0,1-(f.t-f.hit)/.35):1;if(fade<=0)continue;
    const hx=f.x+Math.cos(f.a)*L0,hy=f.y+Math.sin(f.a)*L0;if(!inView(hx,hy,240)&&!inView(f.x,f.y,240))continue;
    const ca=Math.cos(f.a),sa=Math.sin(f.a),nx=-sa,ny=ca,N=Math.max(12,Math.min(48,L0/18|0)),seed=f.x*.013+f.y*.007;
    // smoke behind the hot tip
    c.globalCompositeOperation='source-over';for(let i=0;i<N;i+=3){const k=i/(N-1);if(k<.55)continue;const d=L0*k,w=Math.sin(time*7+i*1.7+seed)*(6+k*26);
      c.globalAlpha=.16*fade*k;c.drawImage(SMOKE,f.x+ca*d+nx*w-22-k*30,f.y+sa*d+ny*w-22-k*30,44+k*60,44+k*60)}
    // fire body: overlapping glowing puffs that widen and cool along the stream
    c.globalCompositeOperation='lighter';
    for(let i=N-1;i>=0;i--){const k=i/(N-1),d=L0*k,flick=.75+.25*Math.sin(time*31+i*2.3+seed),w=Math.sin(time*9+i*1.3+seed)*(3+k*18)+Math.sin(time*17+i*.7)*k*8,
      r=(14+k*40)*flick,px=f.x+ca*d+nx*w+(R()-.5)*k*10,py=f.y+sa*d+ny*w+(R()-.5)*k*10;c.globalAlpha=Math.min(1,(.4-k*.26)*fade);c.drawImage(glow(FCOLS[Math.min(11,Math.round(k*11))]),px-r,py-r,r*2,r*2)}
    // white-hot core near the nozzle
    const CL=Math.min(L0,95),g=c.createLinearGradient(f.x,f.y,f.x+ca*CL,f.y+sa*CL);g.addColorStop(0,`rgba(255,255,240,${.9*fade})`);g.addColorStop(1,'rgba(255,200,120,0)');
    c.globalAlpha=1;c.strokeStyle=g;c.lineCap='round';c.lineWidth=10;c.beginPath();c.moveTo(f.x,f.y);c.lineTo(f.x+ca*CL,f.y+sa*CL);c.stroke();
    // nozzle flare and a burning head while in flight
    if(f.t<.25){const m=1-f.t/.25;c.globalAlpha=m;c.drawImage(glow('255,220,150'),f.x-26,f.y-26,52,52)}
    if(!f.hit){const r=22+6*Math.sin(time*25+seed);c.globalAlpha=.45;c.drawImage(glow('255,150,50'),hx-r*1.6,hy-r*1.6,r*3.2,r*3.2);c.drawImage(glow('255,230,170'),hx-r*.6,hy-r*.6,r*1.2,r*1.2)}}
  c.restore();c.globalAlpha=1;c.globalCompositeOperation='source-over'}
function drawSW(z){drawAllyOrders(z);drawZaps(z);drawReveal(z);drawFlames(z);if(G.swAim&&!G.demo){const m=G.worlds[0].ms;c.save();c.strokeStyle='rgba(255,214,140,.55)';c.lineWidth=2/z;c.setLineDash([16/z,10/z]);c.lineDashOffset=-time*40/z;c.beginPath();c.arc(m.x,m.y,SWR,0,TAU);c.stroke();c.restore()
    if(mouse){const w=G.worlds[0],sw=SW[w.race],p=toW(mouse.x,mouse.y);let dx=p.x-m.x,dy=p.y-m.y,d=hyp(dx,dy)||1;if(d>SWR){p.x=m.x+dx/d*SWR;p.y=m.y+dy/d*SWR}
      const inA=e=>w.race==='Gemma'?segDist(e.x,e.y,m.x,m.y,m.x+dx/d*SWR,m.y+dy/d*SWR)<sw.r+(e.r||U[e.type].len*.4):hyp(e.x-p.x,e.y-p.y)<sw.r+(e.r||0);
      c.save();c.globalCompositeOperation='lighter';c.strokeStyle='rgba(255,120,90,.85)';c.fillStyle='rgba(255,90,60,.08)';c.lineWidth=2/z;
      if(w.race==='Gemma'){c.lineCap='round';c.globalAlpha=.25;c.strokeStyle='rgb(220,160,255)';c.lineWidth=sw.r*2;c.beginPath();c.moveTo(m.x,m.y);c.lineTo(m.x+dx/d*SWR,m.y+dy/d*SWR);c.stroke();c.globalAlpha=1}
      else{c.beginPath();c.arc(p.x,p.y,sw.r,0,TAU);c.fill();c.stroke();c.beginPath();c.moveTo(p.x-14/z,p.y);c.lineTo(p.x+14/z,p.y);c.moveTo(p.x,p.y-14/z);c.lineTo(p.x,p.y+14/z);c.stroke()}
      let n=0;c.strokeStyle='rgba(255,150,110,.9)';c.lineWidth=1.5/z;for(const e of G.ships){if(n>80)break;if(e.hp<=0||!foe(e.w,0)||cloaked(e)||(G.fog&&!seen(e.x,e.y))||!inA(e))continue;n++;c.beginPath();c.arc(e.x,e.y,U[e.type].len*.6+4/z,0,TAU);c.stroke()}
      for(const o of foeMS(0))if(!cloaked(o)&&inA(o)){c.lineWidth=3/z;c.beginPath();c.arc(o.x,o.y,o.r+10,0,TAU);c.stroke()}
      c.restore();c.globalCompositeOperation='source-over';c.font=`600 ${13/z}px Cinzel,serif`;c.textAlign='center';c.fillStyle='rgba(255,220,170,.95)';c.fillText(n?`${n} ship${n>1?'s':''} in range`:'no targets',p.x,p.y-(w.race==='Gemma'?40:sw.r+12)/z*(w.race==='Gemma'?1:z))}}
  if(!G.swq)return;for(const e of G.swq){if(e.t<0||!inView(e.x,e.y,e.k==='beam'?SWR:(e.r||200)+60))continue;const k=e.t/e.life,fa=Math.max(0,1-k);
    if(e.k==='warn'){c.save();c.strokeStyle=`rgba(255,80,60,${.5+.4*Math.sin(time*16)})`;c.lineWidth=3/z;c.setLineDash([14/z,8/z]);c.beginPath();c.arc(e.x,e.y,e.r,0,TAU);c.stroke();c.setLineDash([]);c.globalAlpha=.12;c.fillStyle='rgb(255,80,60)';c.beginPath();c.arc(e.x,e.y,e.r*k,0,TAU);c.fill();c.restore()}
    else if(D3)continue;else if(e.k==='beam'){c.save();c.globalCompositeOperation='lighter';c.lineCap='round';for(const[wd,al,cl]of[[SW.Gemma.r*2.2,.18,'200,120,255'],[SW.Gemma.r*1.2,.35,'230,180,255'],[SW.Gemma.r*.35,.9,'255,245,255']]){c.globalAlpha=al*fa;c.strokeStyle=`rgb(${cl})`;c.lineWidth=wd*(1-k*.5);c.beginPath();c.moveTo(e.x0,e.y0);c.lineTo(e.x1,e.y1);c.stroke()}c.restore()}
    else if(e.k==='ring'){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=fa;c.strokeStyle=`rgb(${e.col})`;c.lineWidth=(10*fa+2)/z;c.beginPath();c.arc(e.x,e.y,e.r*(.3+.7*Math.sqrt(k)),0,TAU);c.stroke();gl(e.col,e.x,e.y,e.r,.35*fa);c.restore()}}
  c.globalAlpha=1;c.globalCompositeOperation='source-over'}
