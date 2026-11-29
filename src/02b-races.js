/* ================= RACES: per-world hulls and motherships (v1.1) ================= */
// helpers
function facets(x,pts,P,edge=.65,lx=-.55,ly=-.83){let cx=0,cy=0;for(const p of pts){cx+=p[0];cy+=p[1]}cx/=pts.length;cy/=pts.length;
  for(let i=0;i<pts.length;i++){const p=pts[i],q=pts[(i+1)%pts.length];let nx=q[1]-p[1],ny=-(q[0]-p[0]);const nl=Math.hypot(nx,ny)||1;const l=sat(.5+.5*(nx/nl*lx+ny/nl*ly));
    x.beginPath();x.moveTo(cx,cy);x.lineTo(p[0],p[1]);x.lineTo(q[0],q[1]);x.closePath();x.fillStyle=css(mixc(P.dark,P.light,.12+l*.8));x.fill()}
  x.strokeStyle=css(P.light,.3);x.lineWidth=.35;x.beginPath();for(const p of pts){x.moveTo(cx,cy);x.lineTo(p[0],p[1])}x.stroke();
  x.strokeStyle=css(P.light,edge);x.lineWidth=.7;pth(x,pts);x.stroke()}
function core(x,px,py,r,A,a=1){const g=x.createRadialGradient(px,py,0,px,py,r);g.addColorStop(0,`rgba(255,255,255,${a})`);g.addColorStop(.3,css(mixc(A,[255,255,255],.4),a*.9));g.addColorStop(.7,css(A,a*.35));g.addColorStop(1,css(A,0));x.fillStyle=g;x.beginPath();x.arc(px,py,r,0,TAU);x.fill()}
function rough(pts,amt,rn,n=2){let o=pts;for(let k=0;k<n;k++){const r=[];for(let i=0;i<o.length;i++){const p=o[i],q=o[(i+1)%o.length];r.push(p);const mx=(p[0]+q[0])/2,my=(p[1]+q[1])/2,L=Math.hypot(q[0]-p[0],q[1]-p[1]);r.push([mx+(rn()-.5)*amt*L*.18,my+(rn()-.5)*amt*L*.18])}o=r}return o}
function cracks(x,rn,n,x0,x1,y0,y1,A,w=.9){x.save();x.shadowColor=css(A);x.shadowBlur=5;x.lineCap='round';x.lineJoin='round';
  for(let i=0;i<n;i++){let px=x0+rn()*(x1-x0),py=y0+rn()*(y1-y0);x.strokeStyle=css(mixc(A,[255,240,200],.35));x.lineWidth=w*(.6+rn()*.8);x.beginPath();x.moveTo(px,py);
    for(let j=0;j<4;j++){px+=(rn()-.5)*14;py+=(rn()-.5)*9;x.lineTo(px,py)}x.stroke()}x.restore()}
function zig(x,x1,y1,x2,y2,rn,A,w=.8,seg=6){x.save();x.shadowColor=css(A);x.shadowBlur=6;x.strokeStyle=css(mixc(A,[255,255,255],.6));x.lineWidth=w;x.beginPath();x.moveTo(x1,y1);
  for(let i=1;i<seg;i++){const t=i/seg,nx=-(y2-y1),ny=x2-x1,l=Math.hypot(nx,ny)||1,o=(rn()-.5)*l*.18;x.lineTo(x1+(x2-x1)*t+nx/l*o,y1+(y2-y1)*t+ny/l*o)}x.lineTo(x2,y2);x.stroke();x.restore()}
function grad(x,P,w,mid=.5){const g=x.createLinearGradient(0,-w,0,w);g.addColorStop(0,css(P.dark));g.addColorStop(mid*.45,css(P.hull));g.addColorStop(mid,css(P.light));g.addColorStop(mid+.18,css(P.hull));g.addColorStop(1,css(P.dark));return g}
function fillG(x,pts,P,w,mid){pth(x,pts);x.fillStyle=grad(x,P,w,mid);x.fill();x.strokeStyle='rgba(0,0,0,.28)';x.lineWidth=.7;x.stroke()}
function eng2(x,px,py,r,E){const g=x.createRadialGradient(px,py,0,px,py,r*1.6);g.addColorStop(0,'#fff');g.addColorStop(.35,css(E));g.addColorStop(1,css(E,0));x.fillStyle=g;x.beginPath();x.ellipse(px,py,r*.8,r*1.4,0,0,TAU);x.fill()}
const RP=n=>RACES[n].pal;

/* ---------- ARIDA: sandstone & bronze, sun-sails, turquoise inlay ---------- */
function sandFill(x,pts,P,w,A){fillG(x,pts,P,w,.46);x.save();pth(x,pts);x.clip();x.strokeStyle=css(P.dark,.35);x.lineWidth=.5;x.beginPath();for(let y=-w;y<w;y+=3.2){x.moveTo(-60,y);x.lineTo(60,y+.6)}x.stroke();x.restore()}
function sail(x,ax,ay,bx,by,cx,cy,P,A){pth(x,[[ax,ay],[bx,by],[cx,cy]]);const g=x.createLinearGradient(ax,ay,cx,cy);g.addColorStop(0,css(P.light,.95));g.addColorStop(1,css(P.hull,.7));x.fillStyle=g;x.fill();x.strokeStyle=css(P.dark,.8);x.lineWidth=.6;x.stroke();
  x.strokeStyle=css(A,.8);x.lineWidth=.9;x.beginPath();x.moveTo((ax+bx)/2,(ay+by)/2);x.lineTo(cx,cy);x.stroke()}
function sun(x,px,py,r){const g=x.createRadialGradient(px,py,0,px,py,r*2.4);g.addColorStop(0,'#fffbe8');g.addColorStop(.35,'#ffd36a');g.addColorStop(.6,'rgba(255,170,60,.45)');g.addColorStop(1,'rgba(255,150,40,0)');x.fillStyle=g;x.beginPath();x.arc(px,py,r*2.4,0,TAU);x.fill()}
function arida(x,type,P,A){const E=P.eng;
  if(type==='fighter'){sail(x,10,-5,-30,-5,-24,-40,P,A);sail(x,10,5,-30,5,-24,40,P,A);sandFill(x,sym([[52,0],[20,-7],[-36,-9],[-46,-5]]),P,9,A);x.fillStyle=css(A);x.fillRect(-10,-1.6,34,3.2);sun(x,26,0,3.2);eng2(x,-46,0,4,E)}
  else if(type==='cruiser'){for(const s of[-1,1])sail(x,26,4*s,-24,6*s,-6,26*s,P,A);sandFill(x,sym([[52,0],[40,-7],[-42,-11],[-50,-7]]),P,11,A);
    for(const [a,b,h] of[[24,-8,6],[8,-14,7.5],[-8,-30,9]]){pth(x,sym([[a,0],[a-1,-h],[b,-h],[b+1,0]]));x.fillStyle=grad(x,P,h,.4);x.fill();x.strokeStyle='rgba(0,0,0,.5)';x.lineWidth=.5;x.stroke()}
    x.fillStyle=css(A);for(const s of[-1,1])x.fillRect(-40,s*9-1,78,1.6);sun(x,-18,0,3.6);for(const y of[-6,0,6])eng2(x,-50,y,3,E)}
  else if(type==='flak'){sandFill(x,sym([[44,0],[30,-16],[-30,-16],[-44,0]]),P,16,A);for(const [tx,ty] of[[14,-8],[14,8],[-14,-8],[-14,8]]){x.fillStyle=css(P.dark);x.beginPath();x.arc(tx,ty,6.5,0,TAU);x.fill();const g=x.createRadialGradient(tx-2,ty-2,0,tx,ty,6);g.addColorStop(0,'#fff3c4');g.addColorStop(1,css(P.hull));x.fillStyle=g;x.beginPath();x.arc(tx,ty,5,0,TAU);x.fill();x.strokeStyle=css(A);x.lineWidth=.8;x.stroke()}
    x.fillStyle=css(A);x.fillRect(-30,-1,60,2);eng2(x,-44,-6,3.5,E);eng2(x,-44,6,3.5,E)}
  else if(type==='bomber'){sail(x,-6,-10,-40,-12,-34,-44,P,A);sail(x,-6,10,-40,12,-34,44,P,A);sandFill(x,sym([[10,0],[0,-14],[-44,-14],[-50,-8]]),P,14,A);
    x.fillStyle=grad(x,P,4,.4);x.fillRect(0,-4,52,8);x.strokeStyle='rgba(0,0,0,.3)';x.lineWidth=.6;x.strokeRect(0,-4,52,8);x.fillStyle=css(P.dark);for(let i=6;i<50;i+=9)x.fillRect(i,-4.6,2.4,9.2);x.fillStyle=css(A);x.fillRect(4,-1,44,2);sun(x,50,0,2.6);sun(x,-22,0,4.4);eng2(x,-50,0,4.2,E)}
  else{for(const s of[-1,1]){sail(x,30,8*s,-20,10*s,-4,40*s,P,A);sail(x,-10,12*s,-46,12*s,-40,36*s,P,A)}sandFill(x,sym([[52,0],[36,-12],[-40,-18],[-50,-12]]),P,18,A);
    for(let k=0;k<4;k++){const h=15-k*3.6,l=40-k*9;pth(x,sym([[l-6,0],[l-12,-h],[-l*.9,-h],[-l*.9-4,0]]));x.fillStyle=grad(x,P,h,.38+k*.04);x.fill();x.strokeStyle='rgba(0,0,0,.45)';x.lineWidth=.5;x.stroke()}
    x.fillStyle=css(A);for(const s of[-1,1])x.fillRect(-44,s*16-1,82,1.6);sun(x,-2,0,6);for(const y of[-9,-3,3,9])eng2(x,-50,y,3,E)}}

/* ---------- GEMMA: faceted living crystal, prismatic core ---------- */
function gemma(x,type,P,A){const E=P.eng;
  const shard=(ax,ay,len,ang,wid)=>{const c=Math.cos(ang),s=Math.sin(ang),px=-s,py=c;facets(x,[[ax+c*len,ay+s*len],[ax+c*len*.3+px*wid,ay+s*len*.3+py*wid],[ax-c*len*.15,ay-s*len*.15],[ax+c*len*.3-px*wid,ay+s*len*.3-py*wid]],P,.7)};
  if(type==='fighter'){shard(-10,-8,36,-2.5,6);shard(-10,8,36,2.5,6);facets(x,sym([[52,0],[18,-9],[-20,-12],[-40,-5]]),P);core(x,4,0,9,A);eng2(x,-40,0,3.5,E)}
  else if(type==='cruiser'){for(const s of[-1,1])for(const [px,ln] of[[18,18],[-4,24],[-26,18]])shard(px,s*8,ln,s*1.9,4.5);facets(x,sym([[52,0],[34,-11],[-34,-12],[-50,0]]),P);
    facets(x,sym([[30,0],[14,-6],[-24,-6],[-34,0]]),P,.5);core(x,0,0,12,A);for(const y of[-5,5])eng2(x,-48,y,3,E)}
  else if(type==='flak'){for(let i=0;i<6;i++){const a=i*TAU/6;shard(Math.cos(a)*8,Math.sin(a)*8,30,a,6)}facets(x,[[16,0],[8,-14],[-8,-14],[-16,0],[-8,14],[8,14]],P);core(x,0,0,13,A)}
  else if(type==='bomber'){shard(-18,-10,34,-2.2,7);shard(-18,10,34,2.2,7);facets(x,sym([[54,0],[44,-5],[-36,-9],[-50,0]]),P,.8);x.save();x.globalCompositeOperation='lighter';x.strokeStyle=css(A,.9);x.lineWidth=2;x.beginPath();x.moveTo(-30,0);x.lineTo(52,0);x.stroke();x.restore();core(x,52,0,6,A);core(x,-20,0,10,A);eng2(x,-50,0,4,E)}
  else{for(let i=0;i<9;i++){const a=PI-1.4+i*.35;shard(-6,0,30+((i*37)%11),a,7)}for(const s of[-1,1])shard(10,s*10,34,s*.9,8);facets(x,sym([[52,0],[30,-16],[-20,-20],[-46,-8]]),P);facets(x,sym([[30,0],[12,-10],[-16,-10],[-24,0]]),P,.5);core(x,0,0,18,A);core(x,34,0,5,A)}}

/* ---------- ELECTRUM: chrome & brass coilworks, tesla arcs ---------- */
function coil(x,px,w,P,A){x.fillStyle=css(P.dark);x.fillRect(px-2.2,-w,4.4,w*2);x.strokeStyle=css(P.trim);x.lineWidth=.6;for(let y=-w+1;y<w;y+=1.6){x.beginPath();x.moveTo(px-2,y);x.lineTo(px+2,y+.8);x.stroke()}x.save();x.shadowColor=css(A);x.shadowBlur=4;x.fillStyle=css(mixc(A,[255,255,255],.5));x.fillRect(px-.5,-w,1,w*2);x.restore()}
function tball(x,px,py,r,P,A){const g=x.createRadialGradient(px-r*.35,py-r*.35,0,px,py,r);g.addColorStop(0,'#fff');g.addColorStop(.4,css(P.light));g.addColorStop(1,css(P.dark));x.fillStyle=g;x.beginPath();x.arc(px,py,r,0,TAU);x.fill();core(x,px,py,r*1.8,A,.5)}
function electrum(x,type,P,A){const E=P.eng,rn=srng(type.length*311+5);
  if(type==='fighter'){fillG(x,sym([[52,0],[24,-6],[-20,-30],[-34,-30],[-24,-7],[-44,-5]]),P,30,.48);x.strokeStyle=css(P.trim);x.lineWidth=1.4;x.beginPath();x.ellipse(-6,0,8,20,0,0,TAU);x.stroke();tball(x,24,0,3.2,P,A);zig(x,-24,-26,-24,26,rn,A,.6,7);eng2(x,-44,0,3.6,E)}
  else if(type==='cruiser'){fillG(x,sym([[52,0],[46,-6],[30,-10],[-38,-11],[-50,-8]]),P,11,.45);for(let i=-30;i<=26;i+=11)coil(x,i,10.5,P,A);tball(x,40,0,4,P,A);tball(x,-40,0,3.4,P,A);zig(x,40,0,-40,0,rn,A,.7,10);for(const y of[-6,0,6])eng2(x,-50,y,3,E)}
  else if(type==='flak'){x.beginPath();x.arc(0,0,22,0,TAU);x.fillStyle=grad(x,P,22,.45);x.fill();x.strokeStyle=css(P.trim);x.lineWidth=2;x.stroke();for(let i=0;i<6;i++){const a=i*TAU/6;tball(x,Math.cos(a)*24,Math.sin(a)*24,3.6,P,A)}tball(x,0,0,8,P,A);for(let i=0;i<3;i++){const a=i*TAU/3+.5;zig(x,0,0,Math.cos(a)*24,Math.sin(a)*24,rn,A,.6,5)}}
  else if(type==='bomber'){for(const s of[-1,1]){x.fillStyle=grad(x,P,3,.4);x.fillRect(-10,s*7-2.2,62,4.4);x.strokeStyle='rgba(0,0,0,.3)';x.lineWidth=.5;x.strokeRect(-10,s*7-2.2,62,4.4)}
    fillG(x,sym([[6,0],[-6,-16],[-40,-20],[-50,-10]]),P,20,.45);coil(x,-20,14,P,A);coil(x,-32,15,P,A);x.save();x.globalCompositeOperation='lighter';x.strokeStyle=css(A,.7);x.lineWidth=1.6;x.beginPath();x.moveTo(-6,0);x.lineTo(52,0);x.stroke();x.restore();zig(x,-6,-7,50,7,rn,A,.6,8);zig(x,-6,7,50,-7,rn,A,.6,8);tball(x,-12,0,5,P,A);eng2(x,-50,0,4.4,E)}
  else{fillG(x,sym([[52,0],[42,-10],[20,-18],[-36,-19],[-50,-12]]),P,19,.45);for(let i=-34;i<=30;i+=9)coil(x,i,17,P,A);x.beginPath();x.arc(-4,0,13,0,TAU);x.fillStyle=grad(x,P,13,.4);x.fill();x.strokeStyle=css(P.trim);x.lineWidth=1.4;x.stroke();tball(x,-4,0,7,P,A);for(const [px,py] of[[38,0],[18,-14],[18,14],[-30,-15],[-30,15]])tball(x,px,py,3.2,P,A);
    for(const [px,py] of[[18,-14],[18,14],[-30,-15],[-30,15],[38,0]])zig(x,-4,0,px,py,rn,A,.6,5);for(const y of[-10,-3,3,10])eng2(x,-50,y,3,E)}}

/* ---------- VULCANIA: basalt hulls split by magma ---------- */
function basalt(x,pts,P,w,rn){pth(x,pts);const g=x.createLinearGradient(0,-w,0,w);g.addColorStop(0,css(P.dark));g.addColorStop(.4,css(P.light));g.addColorStop(.55,css(P.hull));g.addColorStop(1,css(P.dark));x.fillStyle=g;x.fill();
  x.save();pth(x,pts);x.clip();for(let i=0;i<60;i++){x.fillStyle=rn()<.5?'rgba(0,0,0,.35)':'rgba(255,255,255,.07)';x.beginPath();x.arc((rn()-.5)*100,(rn()-.5)*w*2,.6+rn()*2,0,TAU);x.fill()}x.restore();x.strokeStyle='rgba(0,0,0,.38)';x.lineWidth=.9;pth(x,pts);x.stroke()}
function vulcania(x,type,P,A){const E=P.eng,rn=srng(type.length*733+9),L=[255,120,40];
  if(type==='fighter'){basalt(x,rough(sym([[52,0],[10,-10],[-24,-30],[-38,-26],[-30,-8],[-44,-5]]),1,rn,1),P,30,rn);cracks(x,rn,5,-30,30,-14,14,L);core(x,8,0,7,L,.8);eng2(x,-44,0,4,E)}
  else if(type==='cruiser'){basalt(x,rough(sym([[52,0],[40,-10],[0,-14],[-40,-13],[-50,-8]]),1,rn,2),P,14,rn);for(let i=-30;i<=30;i+=15)for(const s of[-1,1]){x.fillStyle='#120c0a';x.beginPath();x.arc(i,s*8,2.6,0,TAU);x.fill();core(x,i,s*8,3.4,L,.85)}cracks(x,rn,8,-40,40,-10,10,L);for(const y of[-6,0,6])eng2(x,-50,y,3.2,E)}
  else if(type==='flak'){basalt(x,rough([[30,0],[18,-22],[-14,-22],[-30,-4],[-24,20],[14,22]],1.2,rn,2),P,22,rn);for(const [tx,ty] of[[10,-10],[10,10],[-12,0]]){x.fillStyle='#1a110d';x.beginPath();x.arc(tx,ty,6,0,TAU);x.fill();core(x,tx,ty,6,L,.95)}cracks(x,rn,6,-24,24,-18,18,L)}
  else if(type==='bomber'){basalt(x,rough(sym([[14,0],[0,-16],[-30,-28],[-48,-20],[-42,-6],[-50,0]]),1,rn,1),P,28,rn);x.fillStyle='#160f0c';x.fillRect(0,-5,52,10);x.save();pth(x,[[0,-5],[52,-5],[52,5],[0,5]]);x.clip();cracks(x,rn,4,4,50,-4,4,L,1.2);x.restore();core(x,52,0,6,L);core(x,-16,0,12,L,.9);cracks(x,rn,5,-40,0,-20,20,L);eng2(x,-50,0,4.6,E)}
  else{basalt(x,rough(sym([[52,0],[38,-16],[6,-22],[-34,-22],[-50,-12]]),1,rn,2),P,22,rn);x.fillStyle='#140d0a';x.beginPath();x.ellipse(-4,0,16,10,0,0,TAU);x.fill();core(x,-4,0,16,L);for(const s of[-1,1])for(let i=-28;i<=32;i+=12){core(x,i,s*15,3.2,L,.9)}cracks(x,rn,12,-44,44,-18,18,L);for(const y of[-10,-3,3,10])eng2(x,-50,y,3.2,E)}}

/* ---------- PROCELLA: storm-slate crescent blades, lightning chevrons ---------- */
function blade(x,px,py,len,dir,P,A){x.beginPath();x.moveTo(px,py);x.quadraticCurveTo(px-len*.2,py+dir*len*.9,px-len*.95,py+dir*len*.55);x.quadraticCurveTo(px-len*.45,py+dir*len*.35,px-len*.35,py+dir*2);x.closePath();
  const g=x.createLinearGradient(px,py,px-len,py+dir*len*.6);g.addColorStop(0,css(P.light));g.addColorStop(1,css(P.dark));x.fillStyle=g;x.fill();x.strokeStyle='rgba(0,0,0,.3)';x.lineWidth=.6;x.stroke();
  x.strokeStyle=css(P.trim,.9);x.lineWidth=1;x.beginPath();x.moveTo(px-len*.2,py+dir*len*.5);x.quadraticCurveTo(px-len*.5,py+dir*len*.62,px-len*.85,py+dir*len*.55);x.stroke()}
function chev(x,px,w,P){x.fillStyle=css(P.trim);x.beginPath();x.moveTo(px+4,0);x.lineTo(px-2,-w);x.lineTo(px-5,-w);x.lineTo(px+1,0);x.lineTo(px-5,w);x.lineTo(px-2,w);x.closePath();x.fill()}
function turbine(x,px,py,r,P,A){x.fillStyle=css(P.dark);x.beginPath();x.arc(px,py,r,0,TAU);x.fill();x.strokeStyle=css(P.light,.8);x.lineWidth=.6;for(let i=0;i<8;i++){const a=i*TAU/8;x.beginPath();x.moveTo(px,py);x.quadraticCurveTo(px+Math.cos(a+.6)*r*.7,py+Math.sin(a+.6)*r*.7,px+Math.cos(a)*r,py+Math.sin(a)*r);x.stroke()}core(x,px,py,r*.7,A,.6)}
function procella(x,type,P,A){const E=P.eng,rn=srng(type.length*919+3);
  if(type==='fighter'){blade(x,14,-3,46,-1,P,A);blade(x,14,3,46,1,P,A);fillG(x,sym([[52,0],[22,-6],[-30,-7],[-42,-3]]),P,7,.45);chev(x,10,5,P);chev(x,0,5.5,P);eng2(x,-42,0,3.6,E)}
  else if(type==='cruiser'){blade(x,30,-6,40,-1,P,A);blade(x,30,6,40,1,P,A);blade(x,-4,-7,34,-1,P,A);blade(x,-4,7,34,1,P,A);fillG(x,sym([[52,0],[36,-9],[-40,-10],[-50,-6]]),P,10,.45);for(let i=30;i>-40;i-=10)chev(x,i,7,P);turbine(x,-20,0,5,P,A);for(const y of[-5,5])eng2(x,-50,y,3,E)}
  else if(type==='flak'){for(let i=0;i<3;i++){x.save();x.rotate(i*TAU/3);blade(x,6,0,34,1,P,A);x.restore()}x.beginPath();x.arc(0,0,15,0,TAU);x.fillStyle=grad(x,P,15,.45);x.fill();x.strokeStyle=css(P.trim);x.lineWidth=1.4;x.stroke();turbine(x,0,0,9,P,A)}
  else if(type==='bomber'){blade(x,-4,-8,46,-1,P,A);blade(x,-4,8,46,1,P,A);fillG(x,sym([[52,0],[46,-4],[-30,-8],[-50,-5]]),P,8,.45);x.save();x.globalCompositeOperation='lighter';zig(x,-20,0,52,0,rn,P.trim,.9,9);x.restore();turbine(x,-24,0,6,P,A);core(x,50,0,5,P.trim,.9);eng2(x,-50,0,4,E)}
  else{for(const s of[-1,1]){blade(x,40,6*s,44,s,P,A);blade(x,10,10*s,46,s,P,A);blade(x,-20,12*s,36,s,P,A)}fillG(x,sym([[52,0],[38,-12],[-36,-15],[-50,-9]]),P,15,.45);for(let i=34;i>-40;i-=9)chev(x,i,10,P);turbine(x,-6,0,10,P,A);turbine(x,26,0,5,P,A);for(const y of[-8,-3,3,8])eng2(x,-50,y,3,E)}}

/* ---------- GELIDA: jagged glacier ice, violet frost core ---------- */
function frost(x,rn,n,w){for(let i=0;i<n;i++){x.fillStyle=`rgba(255,255,255,${.25+rn()*.5})`;x.fillRect((rn()-.5)*96,(rn()-.5)*w*2,.8,.8)}}
function gelida(x,type,P,A){const E=P.eng,rn=srng(type.length*557+1);
  const spike=(ax,ay,len,ang,wid)=>{const c=Math.cos(ang),s=Math.sin(ang),px=-s,py=c;facets(x,[[ax+c*len,ay+s*len],[ax+px*wid,ay+py*wid],[ax-c*3,ay-s*3],[ax-px*wid,ay-py*wid]],P,.8)};
  if(type==='fighter'){spike(-6,-6,34,-2.3,5);spike(-6,6,34,2.3,5);spike(-16,-4,22,-2.8,3);spike(-16,4,22,2.8,3);facets(x,rough(sym([[52,0],[16,-8],[-24,-9],[-42,-4]]),.8,rn,1),P);core(x,6,0,8,A,.8);frost(x,rn,10,8);eng2(x,-42,0,3.4,E)}
  else if(type==='cruiser'){for(const s of[-1,1])for(const [px,ln,a] of[[26,16,1.2],[8,22,1.5],[-12,24,1.7],[-30,18,2]])spike(px,s*9,ln,s*a,4);facets(x,rough(sym([[52,0],[36,-11],[-36,-12],[-50,-5]]),.8,rn,1),P);core(x,-2,0,11,A,.8);frost(x,rn,20,11);for(const y of[-5,5])eng2(x,-48,y,3,E)}
  else if(type==='flak'){for(let i=0;i<8;i++){const a=i*TAU/8;spike(Math.cos(a)*10,Math.sin(a)*10,i%2?22:32,a,5)}facets(x,rough([[18,0],[9,-16],[-9,-16],[-18,0],[-9,16],[9,16]],.8,rn,1),P);core(x,0,0,12,A,.85);frost(x,rn,14,16)}
  else if(type==='bomber'){spike(-18,-10,36,-2.1,7);spike(-18,10,36,2.1,7);facets(x,sym([[56,0],[40,-4],[-36,-9],[-50,0]]),P,.85);x.save();x.globalCompositeOperation='lighter';x.strokeStyle=css(A,.9);x.lineWidth=1.8;x.beginPath();x.moveTo(-34,0);x.lineTo(54,0);x.stroke();x.restore();core(x,54,0,6,A);core(x,-20,0,9,A,.8);frost(x,rn,12,8);eng2(x,-50,0,4,E)}
  else{for(let i=0;i<11;i++){const a=PI-1.5+i*.3;spike(-8,0,26+((i*29)%13),a,6)}for(const s of[-1,1]){spike(30,s*8,30,s*.7,6);spike(4,s*14,34,s*1.2,7)}facets(x,rough(sym([[52,0],[30,-16],[-24,-19],[-48,-8]]),.8,rn,1),P);facets(x,sym([[28,0],[10,-9],[-18,-9],[-26,0]]),P,.5);core(x,-2,0,17,A);frost(x,rn,30,18);for(const y of[-8,-2,4,9])eng2(x,-50,y,3,E)}}

function raceShip(x,type,race,A){const P=RP(race);({Arida:arida,Gemma:gemma,Electrum:electrum,Vulcania:vulcania,Procella:procella,Gelida:gelida})[race](x,type,P,A)}

/* ================= RACE MOTHERSHIPS ================= */
function raceMS(x,y,race,A){const P=RP(race),rn=srng(race.length*131+7);
  if(race==='Arida'){// ring: orbiting obelisks; core: stepped pyramid under a sun
    for(let i=0;i<8;i++){y.save();y.rotate(i*TAU/8);sandFill(y,[[100,0],[94,-6],[66,-6],[62,0],[66,6],[94,6]],P,6,A);y.fillStyle=css(A);y.fillRect(68,-.8,24,1.6);y.restore()}
    y.strokeStyle=css(P.light,.35);y.lineWidth=1.2;y.setLineDash([2,6]);y.beginPath();y.arc(0,0,82,0,TAU);y.stroke();y.setLineDash([]);
    for(let i=0;i<4;i++){x.save();x.rotate(i*TAU/4+PI/4);sail(x,30,-10,30,10,74,0,P,A);x.restore()}
    for(let k=0;k<5;k++){const h=56-k*11;x.save();x.rotate(PI/4);x.beginPath();x.rect(-h/1.4,-h/1.4,h*1.414,h*1.414);x.restore();const g=x.createLinearGradient(-h,-h,h,h);g.addColorStop(0,css(P.light));g.addColorStop(.5,css(P.hull));g.addColorStop(1,css(P.dark));x.fillStyle=g;x.fill();x.strokeStyle='rgba(0,0,0,.45)';x.lineWidth=.8;x.stroke();
      x.save();x.rotate(PI/4);x.strokeStyle=css(A,.75);x.lineWidth=1;x.strokeRect(-h/1.4+3,-h/1.4+3,h*1.414-6,h*1.414-6);x.restore()}
    sun(x,0,0,10)}
  else if(race==='Gemma'){for(let i=0;i<10;i++){const a=i*TAU/10,r=84;y.save();y.translate(Math.cos(a)*r,Math.sin(a)*r);y.rotate(a);facets(y,[[16,0],[0,-7],[-12,0],[0,7]],P,.8);y.restore()}
    for(let i=0;i<9;i++){const a=i*TAU/9+.2,L=46+(i%3)*8;x.save();x.rotate(a);facets(x,[[L,0],[L*.45,-11],[6,0],[L*.45,11]],P,.75);x.restore()}
    facets(x,[[26,0],[13,-22],[-13,-22],[-26,0],[-13,22],[13,22]],P,.8);core(x,0,0,30,A)}
  else if(race==='Electrum'){y.beginPath();y.arc(0,0,92,0,TAU);y.arc(0,0,76,0,TAU,true);y.fillStyle=css(P.dark);y.fill();for(let a=0;a<TAU;a+=.06){y.strokeStyle=css(P.trim,.85);y.lineWidth=.9;y.beginPath();y.moveTo(Math.cos(a)*77,Math.sin(a)*77);y.lineTo(Math.cos(a+.03)*91,Math.sin(a+.03)*91);y.stroke()}
    for(let i=0;i<6;i++){const a=i*TAU/6;tball(y,Math.cos(a)*84,Math.sin(a)*84,8,P,A)}
    x.beginPath();x.arc(0,0,58,0,TAU);x.fillStyle=grad(x,P,58,.42);x.fill();x.strokeStyle=css(P.trim);x.lineWidth=2.4;x.stroke();for(const r of[46,34]){x.strokeStyle=css(P.dark,.8);x.lineWidth=1.4;x.beginPath();x.arc(0,0,r,0,TAU);x.stroke()}
    for(let i=0;i<12;i++){const a=i*TAU/12;x.save();x.rotate(a);x.fillStyle=css(P.dark);x.fillRect(36,-2,12,4);x.restore()}tball(x,0,0,18,P,A);for(let i=0;i<6;i++){const a=i*TAU/6+.26;zig(x,0,0,Math.cos(a)*56,Math.sin(a)*56,rn,A,.9,6)}}
  else if(race==='Vulcania'){const L=[255,120,40];for(let i=0;i<12;i++){const a=i*TAU/12+rn()*.2,r=80+rn()*12;y.save();y.translate(Math.cos(a)*r,Math.sin(a)*r);y.rotate(rn()*TAU);basalt(y,rough([[10,0],[4,-9],[-8,-7],[-10,4],[2,10]],1.2,rn,1),P,10,rn);cracks(y,rn,2,-6,6,-5,5,L,.7);y.restore()}
    basalt(x,rough([[66,0],[40,-48],[-10,-64],[-56,-36],[-64,10],[-30,56],[24,60]],1,rn,2),P,64,rn);x.fillStyle='#100a08';x.beginPath();x.arc(0,0,30,0,TAU);x.fill();core(x,0,0,34,L);cracks(x,rn,18,-55,55,-50,50,L,1.3);for(let i=0;i<6;i++){const a=i*TAU/6;core(x,Math.cos(a)*46,Math.sin(a)*46,6,L,.9)}}
  else if(race==='Procella'){for(let i=0;i<5;i++){y.save();y.rotate(i*TAU/5);y.beginPath();y.moveTo(56,0);for(let t=0;t<=1;t+=.05){const r=56+t*46,a=t*1.6;y.lineTo(Math.cos(a)*r,Math.sin(a)*r)}for(let t=1;t>=0;t-=.05){const r=56+t*40,a=t*1.6-.18;y.lineTo(Math.cos(a)*r,Math.sin(a)*r)}y.closePath();
      const g=y.createRadialGradient(0,0,56,0,0,100);g.addColorStop(0,css(P.light,.95));g.addColorStop(.6,css(P.hull,.7));g.addColorStop(1,css(P.dark,.35));y.fillStyle=g;y.fill();y.strokeStyle=css(P.trim,.75);y.lineWidth=1.4;y.stroke();y.restore()}
    for(let i=0;i<6;i++){x.save();x.rotate(i*TAU/6);blade(x,22,0,48,1,P,A);x.restore()}x.beginPath();x.arc(0,0,40,0,TAU);x.fillStyle=grad(x,P,40,.45);x.fill();x.strokeStyle=css(P.trim);x.lineWidth=2;x.stroke();
    for(let i=0;i<12;i++){const a=i*TAU/12;x.save();x.rotate(a);chev(x,32,4,P);x.restore()}x.fillStyle='#0b1018';x.beginPath();x.arc(0,0,18,0,TAU);x.fill();core(x,0,0,20,P.trim,.7)}
  else if(race==='Gelida'){const spike=(c,ax,ay,len,ang,wid)=>{const co=Math.cos(ang),s=Math.sin(ang),px=-s,py=co;facets(c,[[ax+co*len,ay+s*len],[ax+px*wid,ay+py*wid],[ax-co*3,ay-s*3],[ax-px*wid,ay-py*wid]],P,.8)};
    for(let i=0;i<16;i++){const a=i*TAU/16;spike(y,Math.cos(a)*70,Math.sin(a)*70,i%2?20:34,a,6)}
    for(let i=0;i<8;i++){const a=i*TAU/8+.2;spike(x,Math.cos(a)*30,Math.sin(a)*30,i%2?26:38,a,10)}facets(x,rough([[42,0],[21,-36],[-21,-36],[-42,0],[-21,36],[21,36]],.6,rn,1),P,.8);core(x,0,0,30,A);frost(x,rn,60,40)}}
