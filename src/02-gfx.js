/* ================= NOISE & COLOUR ================= */
function hash3(x,y,z,s){let h=(Math.imul(x,374761393)+Math.imul(y,668265263)+Math.imul(z,1440662683)+Math.imul(s,1013904223))|0;h=Math.imul(h^(h>>>13),1274126177);h^=h>>>16;return(h>>>0)/4294967296}
function noise3(x,y,z,s){const xi=Math.floor(x),yi=Math.floor(y),zi=Math.floor(z),xf=x-xi,yf=y-yi,zf=z-zi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf),w=zf*zf*(3-2*zf);
  const a=hash3(xi,yi,zi,s),b=hash3(xi+1,yi,zi,s),c=hash3(xi,yi+1,zi,s),d=hash3(xi+1,yi+1,zi,s),e=hash3(xi,yi,zi+1,s),f=hash3(xi+1,yi,zi+1,s),g=hash3(xi,yi+1,zi+1,s),h=hash3(xi+1,yi+1,zi+1,s);
  const x1=a+(b-a)*u,x2=c+(d-c)*u,x3=e+(f-e)*u,x4=g+(h-g)*u,y1=x1+(x2-x1)*v,y2=x3+(x4-x3)*v;return y1+(y2-y1)*w}
function fbm(x,y,z,s,o){let t=0,a=.5,f=1,n=0;for(let i=0;i<o;i++){t+=noise3(x*f,y*f,z*f,s+i*17)*a;n+=a;a*=.5;f*=2.03}return t/n}
function ridged(x,y,z,s,o){let t=0,a=.5,f=1,n=0;for(let i=0;i<o;i++){t+=(1-Math.abs(noise3(x*f,y*f,z*f,s+i*31)*2-1))*a;n+=a;a*=.5;f*=2.1}return t/n}
function srng(seed){return()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const hx=h=>{const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255]};
const css=(c,a=1)=>`rgba(${c[0]|0},${c[1]|0},${c[2]|0},${a})`;
const mixc=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
const sat=v=>v<0?0:v>1?1:v,sm=(v,a,b)=>{const t=sat((v-a)/(b-a));return t*t*(3-2*t)};
const cnv=(w,h)=>{const k=document.createElement('canvas');k.width=Math.max(1,Math.ceil(w));k.height=Math.max(1,Math.ceil(h));return k};
const RGB={};function rgb(h){if(RGB[h])return RGB[h];const n=parseInt(h.slice(1),16);return RGB[h]=`${n>>16},${n>>8&255},${n&255}`}

/* ================= GLOW SPRITES ================= */
const GLOW={};
function glow(col){if(GLOW[col])return GLOW[col];const k=cnv(128,128),x=k.getContext('2d'),c=col.split(',').map(Number),w=mixc(c,[255,255,255],.65);
  const g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,css(w,1));g.addColorStop(.12,css(mixc(c,[255,255,255],.3),.9));g.addColorStop(.35,css(c,.38));g.addColorStop(.7,css(c,.08));g.addColorStop(1,css(c,0));
  x.fillStyle=g;x.fillRect(0,0,128,128);return GLOW[col]=k}

/* ================= SHIP SPRITES ================= */
const sym=h=>h.concat(h.slice().reverse().filter(p=>p[1]!==0).map(([a,b])=>[a,-b]));
let ROUND=0;
function pth(x,pts){x.beginPath();const n=pts.length;if(!ROUND||n<3){pts.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.closePath();return}
  const mid=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2];let m0=mid(pts[n-1],pts[0]);x.moveTo(m0[0],m0[1]);
  for(let i=0;i<n;i++){const p=pts[i],q=pts[(i+1)%n],pr=pts[(i-1+n)%n],m1=mid(p,q),L=Math.min(Math.hypot(p[0]-pr[0],p[1]-pr[1]),Math.hypot(q[0]-p[0],q[1]-p[1])),r=Math.min(ROUND*L,ROUND*14);
    const a=[p[0]+(pr[0]-p[0])/Math.hypot(pr[0]-p[0],pr[1]-p[1]||1e-6)*r,p[1]+(pr[1]-p[1])/Math.hypot(pr[0]-p[0],pr[1]-p[1]||1e-6)*r],b=[p[0]+(q[0]-p[0])/Math.hypot(q[0]-p[0],q[1]-p[1]||1e-6)*r,p[1]+(q[1]-p[1])/Math.hypot(q[0]-p[0],q[1]-p[1]||1e-6)*r];
    x.lineTo(a[0],a[1]);x.quadraticCurveTo(p[0],p[1],b[0],b[1]);x.lineTo(m1[0],m1[1])}x.closePath()}
const RROUND={Terra:.32,Arida:.28,Acidus:.45,Gemma:.14,Electrum:.42,Vulcania:.3,Procella:.34,Gelida:.16};
function metal(x,P,w,shade=0){const g=x.createLinearGradient(0,-w,0,w),h=mixc(P.hull,P.dark,shade);g.addColorStop(0,css(P.dark));g.addColorStop(.2,css(mixc(P.light,h,shade)));g.addColorStop(.42,css(h));g.addColorStop(.78,css(mixc(h,P.dark,.55)));g.addColorStop(1,css(P.dark));
  x.fillStyle=g;x.fill();x.lineWidth=.7;x.strokeStyle=css(mixc(P.dark,[0,0,0],.6),.95);x.stroke()}
function lite(x,px,py,r,c,blur=4){x.save();x.shadowColor=css(c);x.shadowBlur=blur;x.fillStyle=css(mixc(c,[255,255,255],.45));x.beginPath();x.arc(px,py,r,0,TAU);x.fill();x.restore()}
function nozzle(x,px,py,r,e){x.fillStyle='#0b0e13';x.beginPath();x.ellipse(px,py,r*.55,r,0,0,TAU);x.fill();const g=x.createRadialGradient(px,py,0,px,py,r*.9);g.addColorStop(0,'#fff');g.addColorStop(.4,css(e));g.addColorStop(1,css(e,0));x.fillStyle=g;x.beginPath();x.ellipse(px,py,r*.4,r*.8,0,0,TAU);x.fill()}
function plines(x,segs,a=.3){x.strokeStyle=`rgba(0,0,0,${a})`;x.lineWidth=.45;x.beginPath();for(const[a1,b1,a2,b2]of segs){x.moveTo(a1,b1);x.lineTo(a2,b2)}x.stroke();x.strokeStyle='rgba(255,255,255,.12)';x.beginPath();for(const[a1,b1,a2,b2]of segs){x.moveTo(a1,b1+.5);x.lineTo(a2,b2+.5)}x.stroke()}
function glass(x,cx,cy,rx,ry,A){const g=x.createLinearGradient(cx-rx,cy-ry,cx+rx,cy+ry);g.addColorStop(0,'#e8fbff');g.addColorStop(.3,css(mixc(A,[20,40,70],.3)));g.addColorStop(1,'#08121e');x.fillStyle=g;x.beginPath();x.ellipse(cx,cy,rx,ry,0,0,TAU);x.fill();x.strokeStyle='rgba(0,0,0,.3)';x.lineWidth=.5;x.stroke()}
function greebles(x,rn,x0,x1,y0,y1,n,P){for(let i=0;i<n;i++){const gx=x0+rn()*(x1-x0),gy=y0+rn()*(y1-y0),w=1+rn()*3,h=.8+rn()*2;x.fillStyle=rn()<.5?css(P.dark,.55):css(P.light,.45);x.fillRect(gx,gy,w,h);x.fillRect(gx,-gy-h,w,h)}}
function terran(x,type,P,A){const rn=srng(type.length*977+7),T=P.trim,E=P.eng;
  if(type==='fighter'){pth(x,[[6,-6],[-22,-40],[-36,-40],[-28,-8]]);metal(x,P,40,.15);pth(x,[[6,6],[-22,40],[-36,40],[-28,8]]);metal(x,P,40,.15);
    x.fillStyle=css(A);for(const s of[-1,1]){pth(x,[[-16,26*s],[-24,38*s],[-30,38*s],[-21,26*s]]);x.fill()}x.fillStyle=css(T,.8);for(const s of[-1,1]){pth(x,[[0,9*s],[-16,30*s],[-19,30*s],[-6,9*s]]);x.fill()}
    pth(x,sym([[50,0],[26,-6],[-6,-9],[-38,-8],[-48,-5]]));metal(x,P,9);plines(x,[[10,-6,10,6],[-14,-8,-14,8],[-30,-7,-30,7]]);glass(x,16,0,11,4,A);
    nozzle(x,-48,-4,3.4,E);nozzle(x,-48,4,3.4,E);lite(x,-35,-39,1.6,[255,70,60]);lite(x,-35,39,1.6,[80,255,120])}
  else if(type==='cruiser'){pth(x,sym([[50,0],[38,-8],[12,-12],[-30,-13],[-44,-11],[-50,-7]]));metal(x,P,13);
    x.fillStyle=css(T,.75);for(const s of[-1,1]){pth(x,[[30,-8*s],[-34,-11.6*s],[-34,-9*s],[30,-5.5*s]]);x.fill()}
    pth(x,sym([[36,0],[30,-4],[-38,-4.5],[-40,0]]));metal(x,P,4.5,-.2);
    plines(x,[[20,-11,20,11],[2,-12,2,12],[-16,-12.6,-16,12.6],[-34,-12.8,-34,12.8],[36,-6,-38,-6],[36,6,-38,6]]);
    for(let i=-26;i<=26;i+=8.5)for(const s of[-1,1]){x.fillStyle='#1a1f27';x.fillRect(i-2.6,s>0?9.6:-12.4,5.2,2.8);x.strokeStyle=css(P.light,.9);x.lineWidth=1.1;x.beginPath();x.moveTo(i-1,s*11);x.lineTo(i-1,s*17);x.moveTo(i+1,s*11);x.lineTo(i+1,s*17);x.stroke()}
    pth(x,[[-20,-6],[-34,-7],[-36,7],[-20,6]]);metal(x,P,7,-.1);pth(x,[[-24,-4],[-32,-4.5],[-33,4.5],[-24,4]]);metal(x,P,4.5,-.3);
    x.fillStyle=css(A);for(let i=-31;i<=-25;i+=2)x.fillRect(i,-.6,1,1.2);
    x.fillStyle=css(A);for(const s of[-1,1]){pth(x,[[44,-3*s],[36,-8.5*s],[33,-8.5*s],[41,-3*s]]);x.fill()}
    greebles(x,rn,-36,28,5,8.5,10,P);
    for(const y of[-7,0,7])nozzle(x,-50,y,3.2,E);lite(x,0,-12.6,1,[255,70,60]);lite(x,0,12.6,1,[80,255,120]);lite(x,46,0,1.1,A,6)}
  else if(type==='flak'){pth(x,sym([[46,0],[32,-12],[-26,-16],[-40,-13],[-46,-7]]));metal(x,P,16);
    x.fillStyle=css(T,.75);for(const s of[-1,1]){pth(x,[[28,-10*s],[-26,-14.5*s],[-26,-11*s],[28,-7*s]]);x.fill()}
    plines(x,[[26,-11,26,11],[0,-14,0,14],[-30,-15,-30,15]]);greebles(x,rn,-38,30,3,7,8,P);
    for(const tx of[16,-14]){const g=x.createRadialGradient(tx-2,-2,1,tx,0,10);g.addColorStop(0,css(P.light));g.addColorStop(1,css(P.dark));x.fillStyle=g;x.beginPath();x.arc(tx,0,9.5,0,TAU);x.fill();x.strokeStyle='#0b0e13';x.lineWidth=.8;x.stroke();
      x.strokeStyle=css(A);x.lineWidth=1;x.beginPath();x.arc(tx,0,7.2,0,TAU);x.stroke();x.strokeStyle='#cfd6de';x.lineWidth=1.3;x.beginPath();for(const a of[-.32,-.11,.11,.32]){x.moveTo(tx+Math.cos(a)*6,Math.sin(a)*6);x.lineTo(tx+Math.cos(a)*19,Math.sin(a)*19)}x.stroke();
      const g2=x.createRadialGradient(tx-1.5,-1.5,0,tx,0,5);g2.addColorStop(0,css(P.light));g2.addColorStop(1,css(P.hull));x.fillStyle=g2;x.beginPath();x.arc(tx,0,5,0,TAU);x.fill()}
    nozzle(x,-46,-5,3.4,E);nozzle(x,-46,5,3.4,E);lite(x,-28,-15.5,1,[255,70,60]);lite(x,-28,15.5,1,[80,255,120])}
  else if(type==='bomber'){pth(x,sym([[48,0],[14,-12],[-14,-44],[-34,-44],[-28,-14],[-44,-9]]));metal(x,P,44,.1);
    x.fillStyle=css(T,.7);for(const s of[-1,1]){pth(x,[[6,-14*s],[-16,-38*s],[-22,-38*s],[-8,-14*s]]);x.fill()}
    x.fillStyle=css(A);for(const s of[-1,1]){pth(x,[[-24,-40*s],[-33,-43.5*s],[-34,-40*s],[-27,-36*s]]);x.fill()}
    pth(x,sym([[44,0],[22,-7],[-36,-8.5],[-44,-5]]));metal(x,P,8.5,-.2);plines(x,[[0,-30,0,30],[-20,-34,-20,34],[20,-10,20,10]]);
    x.fillStyle='#0d1118';x.fillRect(-16,-4.5,30,9);x.save();x.shadowColor=css(A);x.shadowBlur=5;x.fillStyle=css(mixc(A,[255,255,255],.4));for(let i=-13;i<12;i+=5)x.fillRect(i,-3,2.6,6);x.restore();
    glass(x,30,0,8,3.4,A);greebles(x,rn,-30,10,14,26,8,P);nozzle(x,-44,-6,3.6,E);nozzle(x,-44,6,3.6,E);lite(x,-34,-44,1.3,[255,70,60]);lite(x,-34,44,1.3,[80,255,120])}
  else{pth(x,sym([[50,0],[42,-7],[22,-13],[-8,-17],[-36,-17],[-46,-14],[-50,-9]]));metal(x,P,17);
    x.fillStyle=css(T,.75);for(const s of[-1,1]){pth(x,[[36,-6.5*s],[-38,-16*s],[-38,-12.8*s],[36,-4*s]]);x.fill()}
    pth(x,sym([[38,0],[22,-8],[-30,-10.5],[-42,-8]]));metal(x,P,10.5,-.15);pth(x,sym([[26,0],[14,-4],[-26,-5],[-32,0]]));metal(x,P,5,-.3);
    plines(x,[[30,-9,30,9],[10,-14,10,14],[-10,-16.5,-10,16.5],[-30,-16.8,-30,16.8],[34,-3,-30,-3],[34,3,-30,3]]);
    for(const row of[15.8,12.4])for(let i=-34;i<=30;i+=6.4)for(const s of[-1,1]){x.fillStyle='#1a1f27';x.fillRect(i-2,s>0?row-1.6:-row-1.2,4,2.8);x.strokeStyle=css(P.light,.9);x.lineWidth=.9;x.beginPath();x.moveTo(i,s*row);x.lineTo(i,s*(row+5));x.stroke()}
    pth(x,[[-14,-6],[-30,-7.5],[-32,7.5],[-14,6]]);metal(x,P,7.5,-.1);pth(x,[[-18,-4],[-27,-4.5],[-28,4.5],[-18,4]]);metal(x,P,4.5,-.35);
    x.fillStyle=css(A);for(let i=-26;i<=-19;i+=1.8)x.fillRect(i,-.5,.9,1);x.strokeStyle='#cfd6de';x.lineWidth=.6;x.beginPath();x.moveTo(-23,-4);x.lineTo(-23,-12);x.moveTo(-21,4);x.lineTo(-21,10);x.stroke();
    x.fillStyle='#0b0f15';x.fillRect(8,-3.2,16,6.4);x.save();x.shadowColor=css(A);x.shadowBlur=6;x.fillStyle=css(mixc(A,[255,255,255],.5),.9);x.fillRect(9,-2,14,4);x.restore();
    x.save();x.shadowColor=css(A);x.shadowBlur=4;x.strokeStyle=css(A);x.lineWidth=.8;x.beginPath();x.moveTo(36,-6.3);x.lineTo(-36,-15.6);x.moveTo(36,6.3);x.lineTo(-36,15.6);x.stroke();x.restore();
    greebles(x,rn,-40,34,4,9,18,P);for(const y of[-10,-4,4,10])nozzle(x,-50,y,3,E);lite(x,0,-16.8,1,[255,70,60]);lite(x,0,16.8,1,[80,255,120]);lite(x,48,0,1.2,A,6)}}
function org(x,cx,cy,rx,ry,A){const g=x.createRadialGradient(cx+rx*.2,cy-ry*.35,Math.min(rx,ry)*.1,cx,cy,Math.max(rx,ry));g.addColorStop(0,css(mixc(A,[0,0,0],.3)));g.addColorStop(.45,css(mixc(A,[6,4,10],.66)));g.addColorStop(1,css(mixc(A,[2,2,4],.9)));
  x.fillStyle=g;x.fill();x.strokeStyle=css(mixc(A,[0,0,0],.92));x.lineWidth=.8;x.stroke()}
function vein(x,A,pts,w=.9,b=5){x.save();x.shadowColor=css(A);x.shadowBlur=b;x.strokeStyle=css(mixc(A,[255,255,255],.25));x.lineWidth=w;x.lineCap='round';x.beginPath();pts.forEach(([a,c],i)=>i?x.lineTo(a,c):x.moveTo(a,c));x.stroke();x.restore()}
function eye(x,px,py,r){const g=x.createRadialGradient(px,py,0,px,py,r*2.4);g.addColorStop(0,'#fff');g.addColorStop(.25,'#ff6a3a');g.addColorStop(.6,'rgba(255,40,30,.5)');g.addColorStop(1,'rgba(255,40,30,0)');x.fillStyle=g;x.beginPath();x.arc(px,py,r*2.4,0,TAU);x.fill()}
function alien(x,type,A){const D=mixc(A,[4,4,6],.85);
  if(type==='fighter'){x.fillStyle=css(A,.22);for(const s of[-1,1]){x.beginPath();x.moveTo(6,-5*s);x.quadraticCurveTo(-14,-46*s,-40,-34*s);x.quadraticCurveTo(-22,-14*s,-26,-4*s);x.closePath();x.fill();vein(x,A,[[0,-6*s],[-16,-26*s],[-34,-32*s]],.6,3)}
    x.beginPath();x.ellipse(-2,0,32,10.5,0,0,TAU);org(x,-2,0,32,10.5,A);
    x.fillStyle=css(D);for(const s of[-1,1]){x.beginPath();x.moveTo(22,-5*s);x.quadraticCurveTo(46,-16*s,54,-4*s);x.quadraticCurveTo(40,-6*s,30,-1*s);x.closePath();x.fill()}
    for(let i=-20;i<20;i+=8){x.strokeStyle=css(mixc(A,[0,0,0],.5),.7);x.lineWidth=.6;x.beginPath();x.arc(i,0,10,-1.2,1.2);x.stroke()}vein(x,A,[[26,0],[-30,0]],.8);eye(x,24,0,2.2)}
  else if(type==='cruiser'){for(let i=5;i>=0;i--){const cx=34-i*15,rx=13-i*.5,ry=12.5-i*1.3;
      x.fillStyle=css(D);for(const s of[-1,1]){pth(x,[[cx+5,s*ry*.7],[cx-7,s*(ry+10)],[cx-2,s*ry*.6]]);x.fill();vein(x,A,[[cx-1,s*(ry*.9)],[cx-6,s*(ry+8.5)]],.7,4)}
      x.beginPath();x.ellipse(cx,0,rx,ry,0,0,TAU);org(x,cx,0,rx,ry,A);x.strokeStyle=css(mixc(A,[0,0,0],.4),.6);x.lineWidth=.6;x.beginPath();x.arc(cx+3,0,ry*.8,-1.1,1.1);x.stroke()}
    x.beginPath();x.ellipse(44,0,9,7.5,0,0,TAU);org(x,44,0,9,7.5,A);vein(x,A,[[40,0],[20,1.5],[0,-1.5],[-20,1.5],[-44,0]],1.1,6);eye(x,48,-3,1.4);eye(x,48,3,1.4)}
  else if(type==='flak'){x.strokeStyle=css(D);x.lineWidth=2.2;for(const s of[-1,1]){x.beginPath();x.moveTo(-30,s*8);x.quadraticCurveTo(-44,s*20,-52,s*10);x.stroke()}
    x.beginPath();x.ellipse(0,0,36,20,0,0,TAU);org(x,0,0,36,20,A);
    for(const[px,py]of[[14,-13],[14,13],[-12,-15],[-12,15],[30,0]]){const g=x.createRadialGradient(px,py,0,px,py,8);g.addColorStop(0,'#fff');g.addColorStop(.35,css(A));g.addColorStop(.75,css(mixc(A,[0,0,0],.5)));g.addColorStop(1,css(D));x.fillStyle=g;x.beginPath();x.arc(px,py,7,0,TAU);x.fill();x.strokeStyle=css(D);x.lineWidth=.8;x.stroke()}
    vein(x,A,[[-30,0],[-10,-6],[10,0],[26,0]],.9);vein(x,A,[[-10,-6],[-12,-12]],.7,3);vein(x,A,[[0,-3],[14,-10]],.7,3)}
  else if(type==='bomber'){x.beginPath();x.moveTo(48,0);x.bezierCurveTo(20,-16,-8,-50,-40,-42);x.quadraticCurveTo(-24,-22,-32,-8);x.lineTo(-52,0);x.lineTo(-32,8);x.quadraticCurveTo(-24,22,-40,42);x.bezierCurveTo(-8,50,20,16,48,0);x.closePath();org(x,0,0,44,40,A);
    for(const s of[-1,1]){vein(x,A,[[20,-4*s],[0,-20*s],[-24,-36*s]],.8,4);vein(x,A,[[10,-2*s],[-10,-14*s],[-26,-20*s]],.6,3)}
    const g=x.createRadialGradient(4,0,0,4,0,16);g.addColorStop(0,'#fff');g.addColorStop(.3,css(A));g.addColorStop(1,css(A,0));x.fillStyle=g;x.beginPath();x.ellipse(4,0,16,7,0,0,TAU);x.fill();eye(x,38,0,1.8)}
  else{for(let a=-1.25;a<=1.26;a+=.25){const bx=36*Math.cos(a)-2,by=22*Math.sin(a),L=10+8*(1-Math.abs(a));x.fillStyle=css(D);pth(x,[[bx-3*Math.sin(a),by+3*Math.cos(a)*.6],[bx+Math.cos(a)*L,by+Math.sin(a)*L*1.4],[bx+3*Math.sin(a),by-3*Math.cos(a)*.6]]);x.fill();lite(x,bx+Math.cos(a)*L,by+Math.sin(a)*L*1.4,.9,A,4)}
    for(const s of[-1,1]){x.beginPath();x.ellipse(-30,s*14,16,10,0,0,TAU);org(x,-30,s*14,16,10,A)}
    x.beginPath();x.ellipse(-2,0,42,21,0,0,TAU);org(x,-2,0,42,21,A);
    x.beginPath();x.ellipse(-22,0,20,13,0,0,TAU);org(x,-22,0,20,13,A);
    for(const s of[-1,1]){vein(x,A,[[8,0],[-6,-8*s],[-24,-12*s],[-40,-16*s]],1,6);vein(x,A,[[0,0],[16,-10*s],[28,-14*s]],.8,4);vein(x,A,[[-14,-5*s],[-28,-2*s],[-46,-6*s]],.7,4)}
    const g=x.createRadialGradient(12,0,0,12,0,11);g.addColorStop(0,'#fff');g.addColorStop(.25,'#ff7a3a');g.addColorStop(.6,css(A,.7));g.addColorStop(1,css(A,0));x.fillStyle=g;x.beginPath();x.arc(12,0,11,0,TAU);x.fill()}}
const SPR={};
function skinOf(w){return w.i===0?SKINS[SET.skin]:SKINS[w.style===0?'Vanguard':'Aegis']}
function engOf(race,col,skin){return race==='Terra'?SKINS[skin].eng.join(','):RACES[race]&&RACES[race].pal?RACES[race].pal.eng.join(','):rgb(col)}
function shipSprite(type,style,col,skinName){const k=type+style+col+skinName+Q().sk;if(SPR[k])return SPR[k];const u=U[type],L=u.len,K=Q().sk,S=Math.ceil(L*K*(u.uniq?1.45:1.25)),c2=cnv(S,S),x=c2.getContext('2d');
  x.translate(S/2,S/2);x.scale(K*L/100,K*L/100);x.lineJoin='round';x.lineCap='round';const A=hx(col),bt=u.base||type;ROUND=RROUND[style===0?'Terra':style===1?'Acidus':style]||.3;if(u.uniq)uniqUnder(x,type,A);if(style==='Terra'||style===0)terran(x,bt,SKINS[skinName],A);else if(style==='Acidus'||style===1)alien(x,bt,A);else raceShip(x,bt,style,A);
  shipDetail(x,bt,String(style===0?'Terra':style===1?'Acidus':style),A);if(u.uniq)uniqEmblem(x,type,A);ROUND=0;
  polish(c2,S,K,u.uniq?1.3:1);
  return SPR[k]={img:c2,w:S/K}}
/* ================= MOTHERSHIP SPRITES ================= */
function msSprites(style,col,skinName){const k='ms'+style+col+skinName+Q().sk;if(SPR[k])return SPR[k];const K=Q().sk*.6,A=hx(col),P=SKINS[skinName],S=Math.ceil(230*K);
  const core=cnv(S,S),ring=cnv(S,S),x=core.getContext('2d'),y=ring.getContext('2d');x.translate(S/2,S/2);x.scale(K,K);y.translate(S/2,S/2);y.scale(K,K);const rn=srng(String(style).length*99+13);ROUND=(RROUND[style===0?'Terra':style===1?'Acidus':style]||.3)*.8;
  if(style!=='Terra'&&style!=='Acidus'&&style!==0&&style!==1){raceMS(x,y,style,A)}
  else if(style===0||style==='Terra'){
    for(let i=0;i<6;i++){const a=i*TAU/6;y.save();y.rotate(a);pth(y,[[52,-5],[80,-5],[80,5],[52,5]]);metal(y,P,5,.1);y.restore()}
    for(let i=0;i<6;i++){const a0=i*TAU/6+.13,a1=(i+1)*TAU/6-.13;y.beginPath();y.arc(0,0,98,a0,a1);y.arc(0,0,78,a1,a0,true);y.closePath();const g=y.createRadialGradient(0,0,78,0,0,98);g.addColorStop(0,css(P.dark));g.addColorStop(.35,css(P.light));g.addColorStop(.6,css(P.hull));g.addColorStop(1,css(P.dark));y.fillStyle=g;y.fill();y.strokeStyle='rgba(0,0,0,.7)';y.lineWidth=.8;y.stroke();
      y.strokeStyle='rgba(0,0,0,.35)';y.lineWidth=.5;y.beginPath();for(let a=a0+.08;a<a1;a+=.1){y.moveTo(Math.cos(a)*79,Math.sin(a)*79);y.lineTo(Math.cos(a)*97,Math.sin(a)*97)}y.stroke();
      y.beginPath();y.arc(0,0,88,a0+.02,a1-.02);y.strokeStyle=css(P.trim,.8);y.lineWidth=2.2;y.stroke();const am=(a0+a1)/2;lite(y,Math.cos(am)*88,Math.sin(am)*88,1.6,A,8);
      for(let a=a0+.1;a<a1-.05;a+=.14){y.fillStyle='rgba(255,220,150,.85)';y.fillRect(Math.cos(a)*93-.6,Math.sin(a)*93-.6,1.2,1.2)}}
    x.beginPath();for(let i=0;i<6;i++){const a=i*TAU/6+PI/6;i?x.lineTo(Math.cos(a)*60,Math.sin(a)*60):x.moveTo(Math.cos(a)*60,Math.sin(a)*60)}x.closePath();
    let g=x.createRadialGradient(-14,-16,6,0,0,62);g.addColorStop(0,css(P.light));g.addColorStop(.5,css(P.hull));g.addColorStop(1,css(P.dark));x.fillStyle=g;x.fill();x.strokeStyle='rgba(0,0,0,.38)';x.lineWidth=1.2;x.stroke();
    for(let i=0;i<6;i++){const a=i*TAU/6;x.save();x.rotate(a);pth(x,[[40,-14],[54,-20],[54,20],[40,14]]);x.fillStyle=i%2?css(P.trim,.8):css(P.dark,.55);x.fill();x.fillStyle='#090c11';x.fillRect(44,-6,9,12);
      const gg=x.createLinearGradient(44,0,53,0);gg.addColorStop(0,css(A,0));gg.addColorStop(1,css(A,.85));x.fillStyle=gg;x.fillRect(46,-4.5,7,9);x.restore()}
    x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=.6;x.beginPath();for(let i=0;i<12;i++){const a=i*TAU/12+.26;x.moveTo(Math.cos(a)*26,Math.sin(a)*26);x.lineTo(Math.cos(a)*40,Math.sin(a)*40)}x.stroke();
    x.beginPath();x.arc(0,0,36,0,TAU);x.strokeStyle='rgba(0,0,0,.28)';x.lineWidth=3;x.stroke();x.strokeStyle=css(P.light,.5);x.lineWidth=.8;x.beginPath();x.arc(0,0,34,0,TAU);x.stroke();
    for(let i=0;i<24;i++){const a=i*TAU/24;x.fillStyle=i%3?'rgba(255,214,150,.9)':css(A,.95);x.fillRect(Math.cos(a)*30-.8,Math.sin(a)*30-.8,1.6,1.6)}
    g=x.createRadialGradient(-6,-6,2,0,0,22);g.addColorStop(0,'#eafcff');g.addColorStop(.35,css(mixc(A,[20,40,70],.25)));g.addColorStop(1,'#07101b');x.fillStyle=g;x.beginPath();x.arc(0,0,21,0,TAU);x.fill();x.strokeStyle='#0a0d12';x.lineWidth=1.2;x.stroke();
    greebles(x,rn,-36,36,20,34,14,P);x.strokeStyle='#cfd6de';x.lineWidth=.8;x.beginPath();x.moveTo(-50,-30);x.lineTo(-64,-40);x.moveTo(52,26);x.lineTo(62,36);x.stroke();lite(x,-64,-40,1.3,[255,70,60]);lite(x,62,36,1.3,[80,255,120])}
  else{const D=mixc(A,[4,4,6],.85);
    for(let i=0;i<14;i++){const a=i*TAU/14+rn()*.1,r0=58,r1=96+rn()*10;y.fillStyle=css(D);y.beginPath();y.moveTo(Math.cos(a-.12)*r0,Math.sin(a-.12)*r0);y.quadraticCurveTo(Math.cos(a+.1)*(r0+r1)/2,Math.sin(a+.1)*(r0+r1)/2,Math.cos(a+.16)*r1,Math.sin(a+.16)*r1);y.lineTo(Math.cos(a+.12)*r0,Math.sin(a+.12)*r0);y.closePath();y.fill();
      vein(y,A,[[Math.cos(a)*(r0+4),Math.sin(a)*(r0+4)],[Math.cos(a+.1)*(r1-8),Math.sin(a+.1)*(r1-8)]],.9,5);lite(y,Math.cos(a+.16)*r1,Math.sin(a+.16)*r1,1.6,A,7)}
    for(let i=0;i<7;i++){const a=i*TAU/7,px=Math.cos(a)*42,py=Math.sin(a)*42;x.beginPath();x.arc(px,py,24,0,TAU);org(x,px,py,24,24,A)}
    x.beginPath();x.arc(0,0,50,0,TAU);org(x,0,0,50,50,A);
    for(let i=0;i<7;i++){const a=i*TAU/7+.2;vein(x,A,[[Math.cos(a)*14,Math.sin(a)*14],[Math.cos(a+.25)*30,Math.sin(a+.25)*30],[Math.cos(a+.1)*46,Math.sin(a+.1)*46],[Math.cos(a+.35)*60,Math.sin(a+.35)*60]],1.2,7)}
    x.beginPath();x.arc(0,0,22,0,TAU);x.strokeStyle=css(mixc(A,[0,0,0],.4));x.lineWidth=5;x.stroke();for(let i=0;i<10;i++){const a=i*TAU/10;lite(x,Math.cos(a)*22,Math.sin(a)*22,1.4,A,5)}}
  msDetail(x,y,String(style===0?'Terra':style===1?'Acidus':style),A);
  ROUND=0;polish(core,core.width,1,1.6);polish(ring,ring.width,1,1.6);
  return SPR[k]={core,ring,w:S/K}}
/* ================= ASTEROIDS ================= */
function asteroid(seed,rich){const k='ast'+seed+(rich?'r':'')+Q().sk;if(SPR[k])return SPR[k];const K=Q().sk*.8,r=56,S=Math.ceil(r*2.3*K),c2=cnv(S,S),x=c2.getContext('2d');x.translate(S/2,S/2);x.scale(K,K);const rn=srng(seed);
  x.beginPath();for(let i=0;i<=40;i++){const a=i/40*TAU,rr=r*(.72+.32*fbm(Math.cos(a)*1.4,Math.sin(a)*1.4,seed*.1,seed,3));i?x.lineTo(Math.cos(a)*rr,Math.sin(a)*rr):x.moveTo(Math.cos(a)*rr,Math.sin(a)*rr)}x.closePath();
  let g=x.createRadialGradient(-r*.35,-r*.4,r*.1,0,0,r*1.1);if(rich){g.addColorStop(0,'#f4e3b0');g.addColorStop(.45,'#a8833e');g.addColorStop(1,'#2e220f')}else{g.addColorStop(0,'#b9ad9c');g.addColorStop(.45,'#6c6156');g.addColorStop(1,'#231e1a')}x.fillStyle=g;x.fill();x.save();x.clip();
  for(let i=0;i<16;i++){const px=(rn()-.5)*r*1.5,py=(rn()-.5)*r*1.5,cr=2+rn()*8;x.fillStyle='rgba(0,0,0,.3)';x.beginPath();x.arc(px,py,cr,0,TAU);x.fill();x.strokeStyle='rgba(255,240,220,.15)';x.lineWidth=.8;x.beginPath();x.arc(px-.6,py-.6,cr,PI*.9,PI*1.8);x.stroke()}
  g=x.createLinearGradient(-r,-r,r,r);g.addColorStop(.4,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.65)');x.fillStyle=g;x.fillRect(-r*1.3,-r*1.3,r*2.6,r*2.6);x.restore();
  for(let i=0;i<(rich?22:7);i++){const a=rn()*TAU,d=rn()*r*.7,px=Math.cos(a)*d,py=Math.sin(a)*d,c=rich?(rn()<.7?[255,214,110]:[255,245,200]):rn()<.5?[120,230,255]:[255,210,110];x.save();x.translate(px,py);x.rotate(rn()*TAU);x.shadowColor=css(c);x.shadowBlur=8;
    x.fillStyle=css(mixc(c,[255,255,255],.35));pth(x,[[0,-6],[2.2,0],[0,5],[-2.2,0]]);x.fill();x.fillStyle=css(c,.8);pth(x,[[4,-3],[5.5,1],[3.6,4],[2.6,0]]);x.fill();x.restore()}
  return SPR[k]={img:c2,w:S/K}}
/* ================= PLANETS ================= */
const PTYPE={terran:{atm:[110,180,255],cl:[255,255,255],cd:1},desert:{atm:[255,160,110],cl:[255,226,206],cd:.35},toxic:{atm:[170,255,90],cl:[214,232,120],cd:.8},crystal:{atm:[255,120,230],cl:null},
  gas:{atm:[255,180,110],cl:null,ring:[[230,190,140],[160,110,70]]},lava:{atm:[255,110,60],cl:[60,40,36],cd:.5},gas2:{atm:[255,220,120],cl:null,ring:[[240,220,160],[180,140,60]]},ice:{atm:[170,190,255],cl:[240,245,255],cd:.5}};
const PLAN={};
function planetTex(type){const TW=SET.qual==='High'?512:SET.qual==='Medium'?384:256,TH=TW/2,k=type+TW;if(PLAN[k])return PLAN[k];const tex=new Float32Array(TW*TH*3),em=new Float32Array(TW*TH*3),wat=new Uint8Array(TW*TH),cloud=new Float32Array(TW*TH),hg=new Float32Array(TW*TH),s=type.length*131+7;
  for(let v=0;v<TH;v++){const lat=(v/(TH-1)-.5)*PI,py=Math.sin(lat),cr=Math.cos(lat),al=Math.abs(lat);
    for(let u=0;u<TW;u++){const lon=u/TW*TAU,px=cr*Math.cos(lon),pz=cr*Math.sin(lon),i=v*TW+u;let c,e=null,w=0,cl=0;
      if(type==='terran'){const h=fbm(px*1.8,py*1.8,pz*1.8,s,5),m=fbm(px*2.5+9,py*2.5,pz*2.5,s+5,3),sea=.5;
        if(h<sea){c=mixc([36,118,190],[6,28,78],sat((sea-h)*4.4));w=1}else{const el=(h-sea)*2;c=el<.04?[212,198,150]:mixc(mixc([160,140,92],[52,108,48],sat(m*2.2-.5)),[116,102,86],sat((el-.3)*3));if(el>.55)c=mixc(c,[236,240,246],sat((el-.55)*4));
          const n=noise3(px*16,py*16,pz*16,s+77);if(el<.4&&n>.6)e=[255,196,120].map(q=>q*sat((n-.6)*4))}
        if(al>1.18){c=mixc(c,[236,242,248],sat((al-1.18)*5));w=0}cl=sat((fbm(px*2.4,py*3.4,pz*2.4,s+99,5)-.47)*3.2)}
      else if(type==='desert'){const h=fbm(px*1.6,py*1.6,pz*1.6,s,5),r=ridged(px*2.6,py*2.6,pz*2.6,s+3,4);c=mixc([92,32,14],[214,114,62],h);if(r>.8)c=mixc(c,[58,20,10],sat((r-.8)*4));if(al>1.3)c=mixc(c,[240,232,226],sat((al-1.3)*6));cl=sat((fbm(px*3,py*3,pz*3,s+50,4)-.58)*2.5)}
      else if(type==='toxic'){const h=fbm(px*1.7,py*1.7,pz*1.7,s,5);if(h<.48){c=mixc([70,150,24],[24,60,8],sat((.48-h)*4));e=[110,255,40].map(q=>q*(.25+.4*sat((.48-h)*5)));w=1}else c=mixc([20,28,10],[78,90,34],sat((h-.48)*2.5));cl=sat((fbm(px*2,py*4,pz*2,s+70,5)-.5)*2.6)}
      else if(type==='crystal'){const h=fbm(px*1.7,py*1.7,pz*1.7,s,5),r=ridged(px*2.4,py*2.4,pz*2.4,s+8,5);c=mixc([36,10,48],[150,62,170],h);if(r>.76){const t=sat((r-.76)/.24);c=mixc(c,[255,170,240],t*.6);e=[255,110,230].map(q=>q*t)}}
      else if(type==='gas'||type==='gas2'){const t=lat*4+fbm(px*1.5,py*6,pz*1.5,s,4)*2.4,b=.5+.5*Math.sin(t*3),P0=type==='gas'?[[150,66,20],[246,190,120],[255,236,200]]:[[170,128,40],[255,234,150],[200,90,50]];
        c=mixc(P0[0],P0[1],b);const dl=lat-.35,dn=adiff(lon,2.2),dd=Math.sqrt(dl*dl*16+dn*dn*3);if(dd<1)c=mixc(c,P0[2],(1-dd)*.9)}
      else if(type==='lava'){const h=fbm(px*1.8,py*1.8,pz*1.8,s,5),r=ridged(px*2.8,py*2.8,pz*2.8,s+4,5);c=mixc([20,15,13],[72,54,46],h);if(r>.8){const t=sat((r-.8)/.2);c=mixc(c,[130,40,10],t*.6);e=[255,110,24].map(q=>q*t*1.3)}cl=sat((fbm(px*2.5,py*2.5,pz*2.5,s+40,4)-.62)*2)}
      else{const h=fbm(px*1.7,py*1.7,pz*1.7,s,5),r=ridged(px*2.4,py*2.4,pz*2.4,s+6,5);c=mixc([170,170,220],[244,246,255],h);if(r>.82)c=mixc(c,[70,110,210],sat((r-.82)/.18)*1.1);if(r>.92)e=[120,160,255].map(q=>q*.35);cl=sat((fbm(px*2.6,py*2.6,pz*2.6,s+44,4)-.58)*2)}
      hg[i]=w?.3:(c[0]*.3+c[1]*.59+c[2]*.11)/255+noise3(px*22,py*22,pz*22,s+5)*.12;tex[i*3]=c[0];tex[i*3+1]=c[1];tex[i*3+2]=c[2];if(e){em[i*3]=e[0];em[i*3+1]=e[1];em[i*3+2]=e[2]}wat[i]=w;cloud[i]=cl}}
  return PLAN[k]={TW,TH,tex,em,wat,cloud,hg}}
const DISC={};
function disc(S,TH){const dk=S+'_'+TH;if(DISC[dk])return DISC[dk];const n=S*S,lm=new Float32Array(n),tu=new Float32Array(n),tv=new Int16Array(n),sh=new Float32Array(n),ni=new Float32Array(n),sp=new Float32Array(n),rim=new Float32Array(n),al=new Float32Array(n),idx=[];
  const L=[-.55,.5,.67],ln=Math.hypot(...L);L[0]/=ln;L[1]/=ln;L[2]/=ln;const H=[L[0],L[1],L[2]+1],hn=Math.hypot(...H);H[0]/=hn;H[1]/=hn;H[2]/=hn;
  for(let j=0;j<S;j++)for(let i=0;i<S;i++){const nx=(i+.5-S/2)/(S/2),ny=-(j+.5-S/2)/(S/2),d2=nx*nx+ny*ny;if(d2>1.0)continue;const k=j*S+i,nz=Math.sqrt(1-d2),lat=Math.asin(ny),lon=Math.atan2(nx,nz);
    tu[k]=lon/TAU;tv[k]=Math.round((lat/PI+.5)*(TH-1));const ld=nx*L[0]+ny*L[1]+nz*L[2],lam=Math.max(0,ld);lm[k]=ld;sh[k]=.012+.988*Math.pow(sat((ld+.06)/1.06),.9);ni[k]=sat(1-lam*6);sp[k]=Math.pow(Math.max(0,nx*H[0]+ny*H[1]+nz*H[2]),48)*.9;rim[k]=Math.pow(1-nz,2.6)*(.08+lam*1.1);al[k]=sat((1-Math.sqrt(d2))*S*.5);idx.push(k)}
  return DISC[dk]={S,lm,tu,tv,sh,ni,sp,rim,al,idx:Int32Array.from(idx)}}
function planetSprite(w){if(w._pl&&w._pl.S===Q().ps)return w._pl;const S=Q().ps,c2=cnv(S,S);w._pl={S,c:c2,x:c2.getContext('2d'),img:c2.getContext('2d').createImageData(S,S),t:-9,th:R()*TAU};return w._pl}
function renderPlanet(w,dt){const pl=planetSprite(w),T=planetTex(w.ptype),D=disc(pl.S,T.TH),P=PTYPE[w.ptype],d=pl.img.data,TW=T.TW,off=pl.th/TAU*TW,coff=pl.th*1.35/TAU*TW+40,atm=P.atm,cc=P.cl,cd=P.cd||0,dead=!w.alive;
  const TH=T.TH,gasT=w.ptype==='gas'||w.ptype==='gas2',tw0=gasT?.25:1;
  for(let q=0;q<D.idx.length;q++){const k=D.idx[q],v=D.tv[k];let u=(D.tu[k]*TW+off)%TW;if(u<0)u+=TW;const ui=u|0,ti=v*TW+ui,t3=ti*3,ni=D.ni[k],ld=D.lm[k];
    const ur=v*TW+(ui+1)%TW,ul=v*TW+(ui+TW-1)%TW,vu=Math.min(TH-1,v+1)*TW+ui,vd=Math.max(0,v-1)*TW+ui,bx=T.hg[ur]-T.hg[ul],by=T.hg[vu]-T.hg[vd];
    let sh=D.sh[k]*(1+(gasT?0:(-bx*.55+by*.5)*3.2*sat(ld*4+.2)));if(sh<0)sh=0;
    let r=T.tex[t3]*sh+T.em[t3]*ni,g=T.tex[t3+1]*sh+T.em[t3+1]*ni,b=T.tex[t3+2]*sh+T.em[t3+2]*ni;
    const tw=ld>-.08&&ld<.22?(1-Math.abs(ld-.07)/.15)*tw0:0;if(tw>0){r+=70*tw;g+=26*tw;b+=6*tw}
    if(T.wat[ti]){const s=D.sp[k]*255;r+=s;g+=s;b+=s*.95}
    if(cc){let cu=(D.tu[k]*TW+coff)%TW;if(cu<0)cu+=TW;const cs0=T.cloud[v*TW+((cu|0)+4)%TW]*cd;if(cs0>0){const f=1-cs0*.42;r*=f;g*=f;b*=f}const ca=T.cloud[v*TW+(cu|0)]*cd;if(ca>0){const cs=sh*1.05;r=r*(1-ca)+cc[0]*cs*ca;g=g*(1-ca)+cc[1]*cs*ca;b=b*(1-ca)+cc[2]*cs*ca}}
    const rm=D.rim[k];r+=atm[0]*rm;g+=atm[1]*rm;b+=atm[2]*rm;if(dead){const m=(r+g+b)/3*.5;r=m;g=m;b=m}
    r=290*(1-Math.exp(-r/215));g=290*(1-Math.exp(-g/215));b=290*(1-Math.exp(-b/215));
    const o=k*4;d[o]=r;d[o+1]=g;d[o+2]=b;d[o+3]=D.al[k]*255}
  pl.x.putImageData(pl.img,0,0)}
/* ================= BACKGROUND ================= */
const NEB={};
function nebula(name){if(NEB[name])return NEB[name];const S=SECTORS[name],W=400,H=225,c2=cnv(W,H),x=c2.getContext('2d'),im=x.createImageData(W,H),d=im.data,s=name.length*53+11;
  for(let j=0;j<H;j++)for(let i=0;i<W;i++){const nx=i/W*3.2,ny=j/H*1.8,wx=fbm(nx,ny,0,s,4),n1=fbm(nx+wx*1.6,ny+wx*.9,.5,s+3,5),n2=fbm(nx*1.7,ny*1.7+wx,2,s+9,4),du=fbm(nx*2.6,ny*2.6,7,s+20,4);
    const a=sm(n1,.42,.78),b=sm(n2,.5,.82),c=sm(n1*n2*2.1,.36,.7),dk=1-sm(du,.55,.76)*.75;let r=S.dust[0],g=S.dust[1],bl=S.dust[2];
    const K=.24*dk*dk;r+=(S.neb[0][0]*a*1.1+S.neb[1][0]*b*.9+S.neb[2][0]*c*.8)*K;g+=(S.neb[0][1]*a*1.1+S.neb[1][1]*b*.9+S.neb[2][1]*c*.8)*K;bl+=(S.neb[0][2]*a*1.1+S.neb[1][2]*b*.9+S.neb[2][2]*c*.8)*K;
    const o=(j*W+i)*4,lu=(r*.3+g*.59+bl*.11);d[o]=(r*.7+lu*.3)*.92;d[o+1]=(g*.7+lu*.3)*.92;d[o+2]=(bl*.7+lu*.3)*.96;d[o+3]=255}
  x.putImageData(im,0,0);return NEB[name]=c2}
const STARS=[];
function starTiles(){if(STARS.length)return STARS;[[900,.45,.42,0],[220,.8,.6,0],[40,1.2,.75,1]].forEach(([n,sz,br,big],li)=>{const k=cnv(512,512),x=k.getContext('2d'),rn=srng(li*71+3);
    for(let i=0;i<n;i++){const px=rn()*512,py=rn()*512,t=rn(),c=t<.15?[255,210,170]:t<.3?[180,210,255]:[235,240,255],a=br*(.3+rn()*.7),r=sz*(.5+rn()*.8);x.fillStyle=css(c,a);x.beginPath();x.arc(px,py,r,0,TAU);x.fill();
      if(big&&rn()<.35){const g=x.createRadialGradient(px,py,0,px,py,r*7);g.addColorStop(0,css(c,.5*a));g.addColorStop(1,css(c,0));x.fillStyle=g;x.fillRect(px-r*7,py-r*7,r*14,r*14);x.strokeStyle=css(c,.35*a);x.lineWidth=.6;x.beginPath();x.moveTo(px-r*9,py);x.lineTo(px+r*9,py);x.moveTo(px,py-r*9);x.lineTo(px,py+r*9);x.stroke()}}
    STARS.push(k)});return STARS}
let VIG=null;
function vignette(w,h){if(VIG&&VIG.w===w&&VIG.h===h)return VIG.c;const k=cnv(w,h),x=k.getContext('2d'),g=x.createRadialGradient(w/2,h/2,Math.min(w,h)*.35,w/2,h/2,Math.hypot(w,h)*.6);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.72)');x.fillStyle=g;x.fillRect(0,0,w,h);VIG={w,h,c:k};return k}

/* ================= v1.2 DETAIL PASS: volume, sheen, panel lines, light points ================= */
const HARD={Terra:1,Arida:1,Electrum:1,Procella:1};
function shipDetail(x,type,race,A){const rn=srng(type.length*977+race.length*131),big=type==='flag'||type==='cruiser'||type==='bomber';
  x.save();x.globalCompositeOperation='source-atop';
  // volume: light from top-left, shadow bottom-right
  let g=x.createLinearGradient(-30,-40,30,40);g.addColorStop(0,'rgba(255,255,255,.16)');g.addColorStop(.45,'rgba(255,255,255,0)');g.addColorStop(.6,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.38)');x.fillStyle=g;x.fillRect(-64,-64,128,128);
  // edge occlusion toward the hull's outer extents
  g=x.createRadialGradient(0,0,18,0,0,62);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.3)');x.fillStyle=g;x.fillRect(-64,-64,128,128);
  // specular sheen band
  g=x.createLinearGradient(-50,-14,40,10);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.48,'rgba(255,255,255,0)');g.addColorStop(.52,'rgba(255,255,255,.09)');g.addColorStop(.58,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(-64,-64,128,128);
  if(HARD[race]){x.strokeStyle='rgba(0,0,0,.22)';x.lineWidth=.35;x.beginPath();for(let i=0;i<(big?26:10);i++){const px=-44+rn()*88,py=-30+rn()*60,l=4+rn()*12;if(rn()<.5){x.moveTo(px,py);x.lineTo(px+l,py)}else{x.moveTo(px,py);x.lineTo(px,py+l*.5)}}x.stroke();
    x.strokeStyle='rgba(255,255,255,.08)';x.beginPath();for(let i=0;i<(big?14:5);i++){const px=-44+rn()*88,py=-30+rn()*60;x.moveTo(px,py);x.lineTo(px+5+rn()*9,py)}x.stroke()}
  x.globalCompositeOperation='source-atop';
  const lc=race==='Vulcania'?[255,150,60]:race==='Gelida'?[220,240,255]:race==='Gemma'?[255,220,250]:race==='Acidus'?[190,255,90]:race==='Arida'?[110,240,215]:race==='Electrum'?[255,214,150]:race==='Procella'?[255,232,120]:mixc(A,[255,255,255],.55);
  const n=type==='flag'?14:type==='cruiser'?8:type==='bomber'?6:type==='flak'?5:2;
  for(let i=0;i<n;i++){const px=-40+rn()*80,py=(rn()-.5)*(type==='flak'?40:type==='fighter'?10:type==='flag'?34:20),r=.45+rn()*.5;g=x.createRadialGradient(px,py,0,px,py,r*3.2);g.addColorStop(0,css(lc,.95));g.addColorStop(.35,css(lc,.45));g.addColorStop(1,css(lc,0));x.fillStyle=g;x.fillRect(px-r*3.2,py-r*3.2,r*6.4,r*6.4)}
  x.restore()}
function msDetail(x,y,race,A){const rn=srng(race.length*313+17),lc=mixc(A,[255,255,255],.5);
  for(const [cx,R0,R1] of[[x,8,72],[y,60,104]]){cx.save();cx.globalCompositeOperation='source-atop';
    let g=cx.createLinearGradient(-90,-90,90,90);g.addColorStop(0,'rgba(255,255,255,.14)');g.addColorStop(.45,'rgba(255,255,255,0)');g.addColorStop(.6,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.42)');cx.fillStyle=g;cx.fillRect(-120,-120,240,240);
    g=cx.createRadialGradient(0,0,R0,0,0,R1+12);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.28)');cx.fillStyle=g;cx.fillRect(-120,-120,240,240);
    if(HARD[race]){cx.strokeStyle='rgba(0,0,0,.25)';cx.lineWidth=.5;cx.beginPath();for(let i=0;i<60;i++){const a=rn()*TAU,r=R0+rn()*(R1-R0);cx.moveTo(Math.cos(a)*r,Math.sin(a)*r);cx.lineTo(Math.cos(a+.08)*r,Math.sin(a+.08)*r)}cx.stroke()}
    for(let i=0;i<(cx===x?70:90);i++){const a=rn()*TAU,r=R0+rn()*(R1-R0),px=Math.cos(a)*r,py=Math.sin(a)*r,rr=.6+rn()*.8;g=cx.createRadialGradient(px,py,0,px,py,rr*3);g.addColorStop(0,css(lc,.9));g.addColorStop(1,css(lc,0));cx.fillStyle=g;cx.fillRect(px-rr*3,py-rr*3,rr*6,rr*6)}
    cx.restore()}}

/* v1.3 unique-unit emblems: each unit reads at a glance */
function uniqEmblem(x,type,A){const rn=srng(type.length*71);x.save();
  const ring=(r,c,w=1.6)=>{x.strokeStyle=c;x.lineWidth=w;x.beginPath();x.arc(0,0,r,0,TAU);x.stroke()};
  if(type==='bulwark'){core(x,0,0,26,[120,255,170],.55);x.fillStyle='rgba(220,255,235,.95)';x.fillRect(-3,-12,6,24);x.fillRect(-12,-3,24,6);ring(30,'rgba(140,255,190,.8)')}
  else if(type==='spore'){for(let i=0;i<9;i++){const a=rn()*TAU,r=8+rn()*22;core(x,Math.cos(a)*r,Math.sin(a)*r,6+rn()*6,[170,255,70],.8)}ring(34,'rgba(170,255,80,.55)',1.2)}
  else if(type==='prism'){x.beginPath();x.moveTo(52,0);x.lineTo(30,-11);x.lineTo(30,11);x.closePath();const g=x.createLinearGradient(30,0,52,0);g.addColorStop(0,'#ff7ae0');g.addColorStop(.5,'#b4f0ff');g.addColorStop(1,'#fff');x.fillStyle=g;x.fill();core(x,44,0,14,[255,170,240],.9)}
  else if(type==='dynamo'){ring(24,'rgba(255,190,90,.95)',3);ring(32,'rgba(255,230,170,.6)',1.2);for(let i=0;i<6;i++){const a=i*TAU/6;core(x,Math.cos(a)*28,Math.sin(a)*28,5,[255,220,140],.95)}core(x,0,0,14,[255,220,140],.9)}
  else if(type==='magma'){core(x,-6,0,28,[255,110,40],.85);core(x,22,0,12,[255,200,120],.9);x.strokeStyle='rgba(255,170,80,.9)';x.lineWidth=1.4;x.beginPath();for(let i=0;i<5;i++){x.moveTo(-30+rn()*20,(rn()-.5)*24);x.lineTo(10+rn()*24,(rn()-.5)*24)}x.stroke()}
  else if(type==='tempest'){x.strokeStyle='rgba(220,236,255,.85)';x.lineWidth=1.6;for(let i=0;i<3;i++){x.beginPath();for(let t=0;t<1;t+=.05){const a=i*TAU/3+t*4,r=4+t*30;t?x.lineTo(Math.cos(a)*r,Math.sin(a)*r):x.moveTo(Math.cos(a)*r,Math.sin(a)*r)}x.stroke()}core(x,0,0,10,[255,230,120],.9)}
  else if(type==='glacier'){for(let i=0;i<6;i++){const a=i*TAU/6;x.save();x.rotate(a);x.beginPath();x.moveTo(36,0);x.lineTo(16,-6);x.lineTo(16,6);x.closePath();x.fillStyle='rgba(225,245,255,.92)';x.fill();x.restore()}core(x,0,0,16,[190,170,255],.9)}
  else if(type==='dronem'){x.fillStyle='rgba(0,0,0,.28)';for(let i=0;i<6;i++){x.fillRect(-26+i*9,-15,6,5);x.fillRect(-26+i*9,10,6,5)}for(let i=0;i<6;i++){core(x,-23+i*9,-12.5,3,[110,240,215],.95);core(x,-23+i*9,12.5,3,[110,240,215],.95)}core(x,10,0,10,[255,214,140],.8)}
  x.restore()}

/* v1.4.1 premium polish: bevelled rim light, soft shadow rim and a gilded inner edge */
function polish(cv,S,K,str){const d=Math.max(1,S*.012*str),x=cv.getContext('2d');x.save();x.setTransform(1,0,0,1,0,0);
  const t=cnv(S,S),tx=t.getContext('2d');
  // light rim (top-left)
  tx.drawImage(cv,0,0);tx.globalCompositeOperation='destination-out';tx.drawImage(cv,d,d);tx.globalCompositeOperation='source-in';tx.fillStyle='rgba(255,246,226,.55)';tx.fillRect(0,0,S,S);
  x.globalCompositeOperation='lighter';x.drawImage(t,0,0);
  // shadow rim (bottom-right)
  tx.globalCompositeOperation='source-over';tx.clearRect(0,0,S,S);tx.drawImage(cv,0,0);tx.globalCompositeOperation='destination-out';tx.drawImage(cv,-d,-d);tx.globalCompositeOperation='source-in';tx.fillStyle='rgba(0,0,0,.4)';tx.fillRect(0,0,S,S);
  x.globalCompositeOperation='source-atop';x.drawImage(t,0,0);
  // gilded inner edge
  tx.globalCompositeOperation='source-over';tx.clearRect(0,0,S,S);tx.drawImage(cv,0,0);tx.globalCompositeOperation='destination-out';const k=1-.05*str;tx.drawImage(cv,S*(1-k)/2,S*(1-k)/2,S*k,S*k);
  tx.globalCompositeOperation='source-in';const g=tx.createLinearGradient(0,0,S,S);g.addColorStop(0,'rgba(255,226,150,.5)');g.addColorStop(.5,'rgba(220,180,100,.22)');g.addColorStop(1,'rgba(160,120,60,.12)');tx.fillStyle=g;tx.fillRect(0,0,S,S);
  x.globalCompositeOperation='source-atop';x.drawImage(t,0,0);x.restore()}
/* unique units: structures drawn behind the hull so the silhouette itself is different */
function uniqUnder(x,type,A){x.save();const P={dark:[30,34,44],light:[230,236,246],hull:[150,160,176]},T=mixc(A,[255,255,255],.35);
  const pod=(px,py,w,h)=>{const g=x.createLinearGradient(px,py-h,px,py+h);g.addColorStop(0,css(P.light,.95));g.addColorStop(.5,css(P.hull,.95));g.addColorStop(1,css(P.dark,.95));x.fillStyle=g;x.beginPath();x.ellipse(px,py,w,h,0,0,TAU);x.fill()};
  if(type==='bulwark'){for(const s of[-1,1]){pod(-4,s*40,30,9);core(x,20,s*40,9,[140,255,190],.8)}x.strokeStyle='rgba(150,255,200,.45)';x.lineWidth=2;x.beginPath();x.arc(0,0,48,-.9,.9);x.stroke();x.beginPath();x.arc(0,0,48,PI-.9,PI+.9);x.stroke()}
  else if(type==='spore'){for(let i=0;i<5;i++){const a=PI*.55+i*.22,r=40;const px=Math.cos(a)*r,py=Math.sin(a)*r;core(x,px,py,13,[255,60,80],.55);core(x,px,-py,13,[255,60,80],.55)}pod(-20,0,30,24)}
  else if(type==='prism'){x.beginPath();x.moveTo(60,0);x.lineTo(10,-16);x.lineTo(-40,-8);x.lineTo(-40,8);x.lineTo(10,16);x.closePath();const g=x.createLinearGradient(-40,0,60,0);g.addColorStop(0,'rgba(120,60,200,.9)');g.addColorStop(1,'rgba(230,190,255,.95)');x.fillStyle=g;x.fill();for(const s of[-1,1]){x.beginPath();x.moveTo(-10,s*10);x.lineTo(-44,s*44);x.lineTo(-30,s*12);x.closePath();x.fillStyle='rgba(200,150,255,.85)';x.fill()}}
  else if(type==='dynamo'){x.lineWidth=7;x.strokeStyle=css(P.hull,.95);x.beginPath();x.arc(0,0,46,0,TAU);x.stroke();x.lineWidth=2;x.strokeStyle='rgba(255,200,110,.9)';x.beginPath();x.arc(0,0,46,0,TAU);x.stroke();for(let i=0;i<8;i++){const a=i*TAU/8;core(x,Math.cos(a)*46,Math.sin(a)*46,6,[255,214,140],.9)}}
  else if(type==='magma'){x.beginPath();x.moveTo(62,0);x.lineTo(30,-18);x.lineTo(30,18);x.closePath();x.fillStyle='rgba(60,40,36,.95)';x.fill();for(const s of[-1,1]){pod(-10,s*30,26,10);core(x,-28,s*30,10,[255,120,40],.8)}}
  else if(type==='tempest'){for(let i=0;i<4;i++){x.save();x.rotate(i*TAU/4+PI/4);x.beginPath();x.moveTo(10,0);x.quadraticCurveTo(40,-30,56,-6);x.quadraticCurveTo(36,-6,10,8);x.closePath();x.fillStyle='rgba(200,214,232,.9)';x.fill();x.restore()}}
  else if(type==='glacier'){for(let i=0;i<10;i++){const a=PI*.6+i*.21;x.beginPath();x.moveTo(Math.cos(a)*20,Math.sin(a)*20);x.lineTo(Math.cos(a)*(50+i%3*5),Math.sin(a)*(50+i%3*5));x.lineTo(Math.cos(a+.12)*22,Math.sin(a+.12)*22);x.closePath();x.fillStyle='rgba(225,242,255,.92)';x.fill();x.beginPath();x.moveTo(Math.cos(-a)*20,Math.sin(-a)*20);x.lineTo(Math.cos(-a)*(50+i%3*5),Math.sin(-a)*(50+i%3*5));x.lineTo(Math.cos(-a-.12)*22,Math.sin(-a-.12)*22);x.closePath();x.fill()}}
  else if(type==='dronem'){x.fillStyle=css(P.hull,.95);x.beginPath();x.ellipse(-6,0,44,40,0,0,TAU);x.fill();x.fillStyle='rgba(0,0,0,.5)';for(let i=0;i<8;i++){const a=i*TAU/8;x.beginPath();x.arc(-6+Math.cos(a)*34,Math.sin(a)*32,4,0,TAU);x.fill()}}
  x.restore()}
