import {createCanvas,GlobalFonts} from '@napi-rs/canvas';
GlobalFonts.registerFromPath('node_modules/@fontsource/anton/files/anton-latin-400-normal.woff2','Anton');
GlobalFonts.registerFromPath('node_modules/@fontsource/barlow-condensed/files/barlow-condensed-latin-800-normal.woff2','Barlow');
export const W=1080,H=1920,INK='#1b0f14',RED='#d3131f',BLK='#17141a';
export const cl=(x,a=0,b=1)=>x<a?a:x>b?b:x, lp=(a,b,u)=>a+(b-a)*u, sm=x=>{x=cl(x);return x*x*(3-2*x)}, seg=(t,a,b)=>cl((t-a)/(b-a));
export const eo=x=>1-Math.pow(1-cl(x),3), ei=x=>cl(x)**2.5, back=x=>{x=cl(x);const c=2.2;return 1+(c+1)*(x-1)**3+c*(x-1)**2};
export const rnd=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)};
const S=Math.sin,C=Math.cos;
export function mix(a,b,u){ if(typeof a==='number'&&typeof b==='number')return lp(a,b,u);
 if(Array.isArray(a)&&Array.isArray(b))return a.map((v,i)=>mix(v,b[i],u));
 if(a&&b&&typeof a==='object'&&typeof b==='object'){const o={};for(const k of new Set([...Object.keys(a),...Object.keys(b)]))o[k]=k in a?(k in b?mix(a[k],b[k],u):a[k]):b[k];return o}
 return u<.5?a:b}
export function keys(t,ks){ if(t<=ks[0][0])return ks[0][1];for(let i=1;i<ks.length;i++)if(t<ks[i][0])return mix(ks[i-1][1],ks[i][1],sm((t-ks[i-1][0])/(ks[i][0]-ks[i-1][0])));return ks.at(-1)[1]}
// ---------- elenco
const FLA={k:'fla',shorts:'#f6f3ee',sock:'fla'},RIV={k:'riv',shorts:'#1d1b22',sock:'#f5f3f0'};
const P=(team,num,skin,hair,hc,beard,o={})=>({...team,num,skin,hair,hc,beard,...o});
export const CAST={
 gabi:P(FLA,9,'#c98a5e','buzz','#f7e08a','full',{bc:'#2a1812',brow:'#3a2317',bandR:1}),
 bruno:P(FLA,27,'#8a5535','short','#17100e','chin',{bc:'#17100e'}),
 arra:P(FLA,14,'#efbd95','side','#3a2417','stub',{bc:'#6b4a35'}),
 diego:P(FLA,10,'#e3a67c','quiff','#2c1a12','stub',{bc:'#4a3022',cap:1}),
 alves:P(FLA,1,'#e0a67e','short','#22150f','full',{bc:'#22150f',gk:'#f2c21a',shorts:'#22202a',sock:'#f2c21a'}),
 gerson:P(FLA,8,'#6e4229','short','#0f0a09','none'),everton:P(FLA,7,'#d79d73','side','#22150f','stub',{bc:'#5a3a28'}),
 felipe:P(FLA,16,'#e6b087','quiff','#4a2e1c','full',{bc:'#4a2e1c'}),arao:P(FLA,5,'#9a6340','buzz','#1b120f','chin',{bc:'#1b120f'}),
 pinola:P(RIV,22,'#e2a881','bald','#5a4030','stub',{bc:'#6b4a38'}),
 borre:P(RIV,19,'#b67a50','short','#140d0b','chin',{bc:'#1d1310'}),
 pratto:P(RIV,27,'#e8b48d','side','#3c2618','full',{bc:'#3c2618'}),
 armani:P(RIV,1,'#e6b48f','short','#33211a','stub',{bc:'#5b4133',gk:'#27b36a',shorts:'#125a38',sock:'#27b36a'}),
 enzo:P(RIV,24,'#deaa82','side','#2b1b13','full',{bc:'#2b1b13'}),quarta:P(RIV,28,'#d79f78','quiff','#23160f','none'),
 montiel:P(RIV,29,'#b9825a','short','#17100e','none'),casco:P(RIV,20,'#e3ae86','short','#3a2519','stub',{bc:'#6b4a38'}),
};
export const fan=(i,o={})=>P(FLA,'',['#c98a5e','#8a5535','#efbd95','#6e4229','#dca078'][i%5],['short','quiff','side','long','buzz'][i%5],['#1b120f','#3a2417','#120c0a','#4a2e1c'][i%4],['none','full','stub','none','chin'][(i*3)%5],{bc:'#2a1a12',...o});
// ---------- desenho
function limb(c,pts,w0,w1,col,ink=5){ // cápsulas afiladas
 const p=(e)=>{c.lineCap='round';c.lineJoin='round';for(let i=0;i<pts.length-1;i++){const n=6;for(let j=0;j<n;j++){const a=j/n,b=(j+1)/n,g=(i+a)/(pts.length-1);c.lineWidth=lp(w0,w1,g)+e;c.beginPath();c.moveTo(lp(pts[i][0],pts[i+1][0],a),lp(pts[i][1],pts[i+1][1],a));c.lineTo(lp(pts[i][0],pts[i+1][0],b),lp(pts[i][1],pts[i+1][1],b));c.stroke()}}};
 if(ink){c.strokeStyle=INK;p(ink*2)}c.strokeStyle=col;p(0)}
const at=(a,b,u)=>[lp(a[0],b[0],u),lp(a[1],b[1],u)];
function band(c,a,b,u0,u1,w,col){c.lineCap='butt';c.strokeStyle=col;c.lineWidth=w;const p=at(a,b,u0),q=at(a,b,u1);c.beginPath();c.moveTo(...p);c.lineTo(...q);c.stroke()}
function shade(col,k){const n=parseInt(col.slice(1),16),f=v=>Math.round(cl(v*k,0,255));return `rgb(${f(n>>16)},${f(n>>8&255)},${f(n&255)})`}
export function ell(c,x,y,rx,ry,col,ink=0,rot=0){c.beginPath();c.ellipse(x,y,rx,ry,rot,0,7);if(ink){c.strokeStyle=INK;c.lineWidth=ink*2;c.stroke()}c.fillStyle=col;c.fill()}
function facePath(c,t,g=0){c.beginPath();c.moveTo(-40-g,-6);c.bezierCurveTo(-42-g,-64-g,42+g,-64-g,40+g,-6);c.bezierCurveTo(40+g,22,26+t*6,47+g,t*8,48+g);c.bezierCurveTo(-26+t*6,47+g,-40-g,22,-40-g,-6);c.closePath()}
export function head(c,ch,e,t=0,isBack=false){
 const at_=Math.abs(t),fx=t*17,sk=ch.skin,dk=shade(sk,.78);
 // orelhas
 if(at_<.55||isBack){for(const s of[-1,1])ell(c,s*40-t*6,2,8,12,dk,4)}
 if(ch.hair==='long'){c.beginPath();c.moveTo(-48,-20);c.bezierCurveTo(-60,40,-50,72,-36,78);c.lineTo(36,78);c.bezierCurveTo(50,72,60,40,48,-20);c.closePath();c.fillStyle=ch.hc;c.strokeStyle=INK;c.lineWidth=9;c.stroke();c.fill()}
 facePath(c,t);c.strokeStyle=INK;c.lineWidth=10;c.lineJoin='round';c.stroke();c.fillStyle=sk;c.fill();
 c.save();facePath(c,t);c.clip();
 if(isBack){ if(ch.hair!=='bald'){c.fillStyle=ch.hc;c.fillRect(-60,-70,120,ch.hair==='long'?140:86);c.fillStyle='rgba(0,0,0,.18)';c.beginPath();c.ellipse(30,-6,26,60,0,0,7);c.fill()}
  else{c.strokeStyle=dk;c.lineWidth=3;for(const y of[14,24]){c.beginPath();c.moveTo(-18,y);c.quadraticCurveTo(0,y+5,18,y);c.stroke()}ell(c,-14,-36,12,7,'rgba(255,255,255,.55)',0,-.5)}
  c.restore();if(ch.hair!=='bald')hairTop(c,ch,0,true);return}
 c.fillStyle='rgba(90,20,30,.16)';c.beginPath();c.ellipse(-t*34+(at_<.2?34:0),8,24,60,0,0,7);c.fill();
 // barba
 if(ch.beard!=='none'){c.fillStyle=ch.bc;c.globalAlpha=ch.beard==='stub'?.38:1;c.beginPath();
  if(ch.beard==='chin'){c.ellipse(fx,42,17,13,0,0,7);c.fill();c.fillRect(fx-13,14.5,26,3.5)}
  else{c.moveTo(-46,0);c.quadraticCurveTo(-34+fx*.4,18,-20+fx,13);c.quadraticCurveTo(fx,8,20+fx,13);c.quadraticCurveTo(34+fx*.4,18,46,0);c.lineTo(50,60);c.lineTo(-50,60);c.closePath();c.fill()}
  c.globalAlpha=1}
 c.restore();
 if(at_>=.55)ell(c,-t*22,2,8,12,dk,3);
 // boca
 const m=e.mouth||'neutral',mx=fx,my=26,o=e.open??1;c.strokeStyle=INK;c.lineWidth=4;c.lineCap='round';
 if(ch.beard==='full'){ell(c,mx,my,17,8+(m==='shout'||m==='o'?6*o:0),dk)}
 if(m==='shout'){c.beginPath();c.moveTo(mx-17,my-7);c.quadraticCurveTo(mx,my-12,mx+17,my-7);c.quadraticCurveTo(mx+13,my+15*o,mx,my+16*o);c.quadraticCurveTo(mx-13,my+15*o,mx-17,my-7);c.closePath();c.stroke();c.fillStyle='#5b0d18';c.fill();c.save();c.clip();c.fillStyle='#fff';c.fillRect(mx-16,my-12,32,8.5);ell(c,mx,my+15*o,10,7,'#e2596a');c.restore()}
 else if(m==='smile'){c.beginPath();c.moveTo(mx-19,my-5);c.quadraticCurveTo(mx,my-1,mx+19,my-5);c.quadraticCurveTo(mx,my+20,mx-19,my-5);c.closePath();c.stroke();c.fillStyle='#fff';c.fill()}
 else if(m==='grit'){c.beginPath();c.roundRect(mx-16,my-6,32,13,5);c.stroke();c.fillStyle='#fff';c.fill();c.lineWidth=1.8;c.beginPath();c.moveTo(mx-15,my);c.lineTo(mx+15,my);for(let i=-8;i<=8;i+=8){c.moveTo(mx+i,my-6);c.lineTo(mx+i,my+7)}c.stroke()}
 else if(m==='o'){ell(c,mx,my+1,8,10*o,'#5b0d18',3)}
 else if(m==='sad'){c.beginPath();c.moveTo(mx-15,my+6);c.quadraticCurveTo(mx,my-8,mx+15,my+6);c.stroke()}
 else{c.beginPath();c.moveTo(mx-12,my);c.lineTo(mx+12,my);c.stroke()}
 // olhos
 const ex=16*(1-at_*.28),br=e.brow??0,eo_=e.eye??1,gx=(e.gx??t*.8)*3.6,gy=(e.gy??0)*3.6;
 for(const s of[-1,1]){const x=fx+s*ex,w=9.5*(1-(s*t>0?at_*.3:0));
  if(eo_<.12||e.happy){c.beginPath();c.lineWidth=4.5;c.moveTo(x-w,-5);c.quadraticCurveTo(x,e.happy?-14:1,x+w,-5);c.stroke()}
  else{ell(c,x,-6,w,9.5*eo_,'#fff',2.4);c.save();c.beginPath();c.ellipse(x,-6,w,9.5*eo_,0,0,7);c.clip();ell(c,x+gx,-6+gy,5.4,6,'#2b150e');ell(c,x+gx+1.7,-8.5+gy,1.8,1.8,'#fff');c.restore()}
  // sobrancelha: br>0 raiva, br<0 aflição
  c.strokeStyle=ch.brow||(ch.hair==='bald'?'#4a3226':ch.hc);c.lineWidth=6;c.beginPath();c.moveTo(x-s*10,-19+br*5-(br<0?-br*6:0)-(eo_>1?4:0));c.lineTo(x+s*11,-21-br*5+(br<0?-br*4:0)-(eo_>1?4:0));c.stroke();c.strokeStyle=INK}
 // nariz
 c.lineWidth=4;c.strokeStyle=shade(sk,.55);c.beginPath();const nd=t<0?-1:1;c.moveTo(fx+nd*2,-2);c.quadraticCurveTo(fx+nd*(9+at_*5),11,fx-nd*2,12);c.stroke();
 hairTop(c,ch,t,false);
 if(ch.hair==='bald'){ell(c,-14+t*8,-38,11,6,'rgba(255,255,255,.6)',0,-.5)}
 if(e.sweat){for(let i=0;i<3;i++){const u=(e.sweat*.6+i*.37)%1;ell(c,[-33,35,-24][i],-30+u*50,3.6,5.5,`rgba(150,220,255,${.95*(1-u)})`,0)}}
 if(e.tear){for(const s of[-1,1]){const u=(e.tear*.8+(s>0?.4:0))%1;ell(c,fx+s*ex+s*3,6+u*34,4,6.5,`rgba(130,210,255,${1-u*.6})`)}}
}
function hairTop(c,ch,t,bk){ if(ch.hair==='bald')return;const h=ch.hair,g=h==='buzz'?2:h==='short'?5:8,y0=bk?2:-12,hx=t*9;
 c.beginPath();c.moveTo(-41-g*.5,y0);c.bezierCurveTo(-46-g,-66-g,46+g,-66-g,41+g*.5,y0);
 if(bk){c.quadraticCurveTo(0,y0+6,-41,y0)}
 else if(h==='buzz'||h==='short'){c.lineTo(35,-22);c.quadraticCurveTo(30+hx,-34,20+hx,-34);c.lineTo(-20+hx,-34);c.quadraticCurveTo(-30+hx,-34,-35,-22)}
 else if(h==='side'){c.lineTo(34,-24);c.quadraticCurveTo(10+hx,-30,-22+hx,-40);c.quadraticCurveTo(-32,-32,-35,-20)}
 else if(h==='quiff'){c.lineTo(34,-24);c.quadraticCurveTo(24+hx,-42,hx,-36);c.quadraticCurveTo(-20+hx,-32,-35,-22)}
 else {c.lineTo(36,0);c.quadraticCurveTo(26+hx,-34,hx,-38);c.quadraticCurveTo(-26+hx,-34,-36,0)}
 c.closePath();c.strokeStyle=INK;c.lineWidth=5;c.lineJoin='round';c.stroke();c.fillStyle=ch.hc;c.fill();
 if(h==='quiff'&&!bk){c.beginPath();c.moveTo(-26+hx,-50);c.quadraticCurveTo(hx,-82,34+hx,-54);c.quadraticCurveTo(10+hx,-52,-26+hx,-50);c.closePath();c.stroke();c.fill()}
 c.strokeStyle='rgba(255,255,255,.28)';c.lineWidth=5;c.lineCap='round';c.beginPath();c.arc(0,-8,42,-2.3,-1.7);c.stroke();
 if(h==='buzz'){c.fillStyle='rgba(120,70,20,.30)';for(let i=0;i<22;i++){const a=-2.6+rnd(i)*2.1,r=33+rnd(i+50)*13;c.beginPath();c.arc(C(a)*r,-8+S(a)*r*1.02,1.4,0,7);c.fill()}}
}
function torso(c,ch,sw,hw,bk,turn){
 const path=()=>{c.beginPath();c.moveTo(-hw,6);c.quadraticCurveTo(-hw-2,-50,-sw,-104);c.quadraticCurveTo(-sw+4,-124,-15,-128);c.lineTo(15,-128);c.quadraticCurveTo(sw-4,-124,sw,-104);c.quadraticCurveTo(hw+2,-50,hw,6);c.closePath()};
 path();c.strokeStyle=INK;c.lineWidth=10;c.lineJoin='round';c.stroke();
 c.save();path();c.clip();
 if(ch.gk){c.fillStyle=ch.gk;c.fillRect(-70,-140,140,160);c.fillStyle='rgba(0,0,0,.16)';c.fillRect(-70,-60,140,14);c.fillRect(-70,-38,140,8)}
 else if(ch.k==='fla'){for(let i=0;i<7;i++){c.fillStyle=i%2?BLK:RED;c.fillRect(-70,-134+i*22,140,22.5)}}
 else{c.fillStyle='#fbfaf7';c.fillRect(-70,-140,140,160);c.fillStyle=RED;c.beginPath();const d=bk?-1:1;c.moveTo(-d*62,-140);c.lineTo(-d*22,-140);c.lineTo(d*58,14);c.lineTo(d*18,14);c.closePath();c.fill()}
 c.fillStyle='rgba(20,0,20,.2)';c.beginPath();c.ellipse(turn<0?sw+4:-sw-4,-50,24,90,0,0,7);c.fill();c.restore();
 // gola
 c.beginPath();if(bk){c.moveTo(-15,-127);c.quadraticCurveTo(0,-121,15,-127)}else{c.moveTo(-16,-128);c.lineTo(turn*6,-112);c.lineTo(16,-128)}c.strokeStyle=ch.k==='fla'&&!ch.gk?'#fff':INK;c.lineWidth=5;c.stroke();
 if(ch.num!==''){c.font=`${bk?64:44}px Anton`;c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';const nx=turn*13,ny=bk?-68:-64;c.strokeStyle=ch.k==='fla'?INK:'#fff';c.lineWidth=9;c.strokeText(ch.num,nx,ny);c.fillStyle=ch.k==='fla'||ch.gk?'#fff':INK;c.fillText(ch.num,nx,ny)}
}
export const D={lean:0,turn:0,lift:0,rot:0,legs:[[-.12,-.06],[.12,.06]],arms:[[-.25,-.1],[.25,.1]],lf:[1,1],sf:[1,1],af:[1,1],ht:0,face:{}};
const L1=88,L2=84,A1=62,A2=58;
export function person(c,x,y,s,ch,pose){
 const p={...D,...pose},bk=!!p.back,at_=bk?0:Math.abs(p.turn),sw=lp(48,33,at_),hw=lp(32,25,at_);
 const vx=(a,l)=>[S(a)*l,C(a)*l];
 const hips=[-1,1].map(q=>[q*lp(17,7,at_),0]);let low=0;
 const legs=[0,1].map(i=>{const[a,b]=p.legs[i],h=hips[i],k0=vx(a,L1*p.lf[i]),f0=vx(b,L2*p.sf[i]),k=[h[0]+k0[0],k0[1]],f=[k[0]+f0[0],k[1]+f0[1]];low=Math.max(low,k[1]+13,f[1]+15);return[h,k,f]});
 c.save();c.translate(x,y);c.scale(s,s);
 if(!p.noShadow){const sh=cl(1-p.lift/500,.25,1);c.save();c.globalAlpha=.32*sh;ell(c,0,0,85*sh*(p.rot?1.5:1),15*sh,'#041a08');c.restore()}
 c.translate(0,-low-p.lift);if(p.rot){c.translate(0,-40);c.rotate(p.rot);c.translate(0,40)}
 const drawLeg=i=>{const[h,k,f]=legs[i];limb(c,[h,k,f],34,21,ch.skin);
  const sk=ch.sock==='fla'?RED:ch.sock;limb(c,[at(k,f,.3),f],24,20,sk,0);if(ch.sock==='fla'){for(const u of[.38,.62,.86])band(c,k,f,u,u+.12,23,BLK)}
  // chuteira
  const dir=bk?(i?.35:-.35):(at_>.25?Math.sign(p.turn):(i?.6:-.6)),fa=p.legs[i][1];c.save();c.translate(...f);c.rotate(-fa*.75);c.beginPath();c.moveTo(-dir*12-6*(1-Math.abs(dir)),-6);c.lineTo(dir*8+9*(1-Math.abs(dir)),-9);c.quadraticCurveTo(dir*34,0,dir*33,13);c.lineTo(-dir*14-8*(1-Math.abs(dir)),13);c.closePath();c.strokeStyle=INK;c.lineWidth=8;c.lineJoin='round';c.stroke();c.fillStyle=ch.k==='fla'?'#ffd23c':'#35c3ff';c.fill();c.restore();
  // calção
  limb(c,[[h[0],-4],at(h,k,.62)],42,44,ch.shorts)};
 drawLeg(0);drawLeg(1);ell(c,0,0,hw+5,17,ch.shorts);
 c.rotate(p.lean);
 const sh=[-1,1].map(q=>[lp(q*(sw-7),-p.turn*(bk?0:10)+q*4,at_),-104]);
 const arms=[0,1].map(i=>{const a=sh[i];if(p.ha&&p.ha[i]){const[hx,hy,sg=1]=p.ha[i];let dx=hx-a[0],dy=hy-a[1],d=Math.hypot(dx,dy),m=(A1+A2)*.995;if(d>m){dx*=m/d;dy*=m/d;d=m}d=Math.max(d,12);const g=Math.acos(cl((A1*A1+d*d-A2*A2)/(2*A1*d),-1,1)),b=Math.atan2(dy,dx)+(i?-1:1)*g*sg;return[a,[a[0]+C(b)*A1,a[1]+S(b)*A1],[a[0]+dx,a[1]+dy]]}
  const u=vx(p.arms[i][0],A1*p.af[i]),v=vx(p.arms[i][1],A2*p.af[i]);return[a,[a[0]+u[0],a[1]+u[1]],[a[0]+u[0]+v[0],a[1]+u[1]+v[1]]]});
 const drawArm=i=>{const[a,e,h]=arms[i];limb(c,[a,e,h],26,18,ch.skin);if(p.flex){const m=at(a,e,.62);ell(c,m[0],m[1]-9,20,15,ch.skin,4,Math.atan2(e[1]-a[1],e[0]-a[0]));limb(c,[at(a,e,.4),e,h],23,18,ch.skin,0)}
  const sl=ch.gk?ch.gk:ch.k==='fla'?RED:'#fbfaf7',en=ch.gk?h:at(a,e,.68);if(ch.gk)limb(c,[a,e,at(e,h,.8)],33,25,sl);else{limb(c,[a,en],33,35,sl);if(ch.k==='fla')band(c,a,e,.3,.5,34,BLK);else band(c,a,e,.56,.7,35,RED)}
  if(ch.cap&&i===1)band(c,a,e,.42,.62,37,'#ffd23c');
  ell(c,h[0],h[1],ch.gk?18:13.5,ch.gk?18:13.5,ch.gk?'#fff':ch.skin,4);if(ch.gk)ell(c,h[0],h[1],9,9,'#ff7b2e');
  if(p.fist){c.strokeStyle=INK;c.lineWidth=2;c.beginPath();for(const q of[-5,0,5]){c.moveTo(h[0]+q,h[1]-10);c.lineTo(h[0]+q,h[1]-3)}c.stroke()}};
 const front=p.armsFront;
 if(!front){drawArm(0);if(at_<.25&&!bk)drawArm(1)}
 // pescoço
 const hx=p.turn*(bk?0:7),nk=()=>limb(c,[[0,-122],[hx*.6,-140]],25,25,shade(ch.skin,.82));
 if(bk){torso(c,ch,sw,hw,bk,0);nk()}else{nk();torso(c,ch,sw,hw,bk,p.turn)}
 c.save();c.translate(hx,-178);c.rotate(p.ht);head(c,ch,p.face,p.turn,bk);if(p.hat){c.fillStyle=RED;c.strokeStyle=INK;c.lineWidth=5;c.beginPath();c.moveTo(-45,-24);c.bezierCurveTo(-48,-74,48,-74,45,-24);c.closePath();c.stroke();c.fill();c.fillStyle=BLK;c.fillRect(-45,-34,90,13)}c.restore();
 if(front){drawArm(0);drawArm(1)}else if(at_>=.25||bk)drawArm(1);
 if(p.over)p.over(c,arms);
 c.restore();
}
// ---------- poses
export const run=(ph,d,o={})=>{const l=q=>{const a=S(q),v=C(q);const th=d*(a*.95+.18);return[th,th-d*(.22+1.35*Math.max(0,v)**1.2)]},ar=q=>{const u=-d*S(q)*.95;return[u,u+d*1.45]};
 return{lean:d*.2,turn:d*.95,lift:12+14*Math.abs(C(ph)),legs:[l(ph+Math.PI),l(ph)],arms:[ar(ph+Math.PI),ar(ph)],face:{mouth:'grit',brow:.7},...o}};
export const runBack=(ph,o={})=>{const u=S(ph),f=q=>q>0?[1,.45]:[.92,1];const a=f(u),b=f(-u);const k=Math.abs(u);
 return{back:1,lean:.05*u,lift:10*Math.abs(C(ph)),legs:[[-.1,-.03],[.1,.03]],lf:[lp(1,u>0?.75:1,k),lp(1,u<0?.75:1,k)],sf:[lp(1,u>0?.4:1,k),lp(1,u<0?.4:1,k)],arms:[[-.5,-.5+1.5*Math.max(0,-u)],[.5,.5-1.5*Math.max(0,u)]],af:[.9,.9],...o}};
export const flexP=(t,o={})=>({flex:1,fist:1,arms:[[-1.62-.08*S(t*9),-2.75-.22*S(t*9)],[1.62+.08*S(t*9),2.75+.22*S(t*9)]],legs:[[-.28,-.16],[.28,.16]],...o});
export const joy=(t,i=0,o={})=>{const q=t*9+i*1.7,j=Math.abs(S(q));return{lift:j*50,arms:[[-2.6+.25*S(q*1.3),-2.9+.2*S(q)],[2.6+.25*S(q*1.1),2.9-.2*C(q)]],legs:[[-.15-.2*j,-.1+.5*j],[.15+.2*j,.1-.5*j]],face:{mouth:'shout',open:.9+.3*S(q),brow:-.2,happy:i%2},ht:.1*S(q*.7),...o}};
export const headHands=(t,o={})=>({armsFront:1,ha:[[-37,-203+3*S(t*3),-1],[37,-203+3*S(t*3+.4),-1]],face:{mouth:'grit',brow:-1,eye:1.15,sweat:t+.1,gx:S(t*2.4)},ht:.05*S(t*2.1),lean:.02*S(t*1.7),...o});
export const pray=(t,o={})=>({armsFront:1,ha:[[-6,-98+4*S(t*4),-1],[8,-98+4*S(t*4),-1]],face:{mouth:Math.sin(t*11)>0?'neutral':'o',open:.5,brow:-.9,eye:.05},ht:.08+.05*S(t*2),...o});
export function ball(c,x,y,r,a=0){ell(c,x,y,r,r,'#fff',Math.max(2,r*.12));c.save();c.beginPath();c.arc(x,y,r,0,7);c.clip();c.translate(x,y);c.rotate(a);c.fillStyle='#22202b';const pent=(px,py,q,ro)=>{c.beginPath();for(let i=0;i<5;i++){const z=ro+i*1.2566;c[i?'lineTo':'moveTo'](px+C(z)*q,py+S(z)*q)}c.closePath();c.fill()};pent(0,0,r*.36,0);for(let i=0;i<5;i++){const z=i*1.2566;pent(C(z)*r*.95,S(z)*r*.95,r*.32,z+3.14);c.strokeStyle='#22202b';c.lineWidth=r*.06;c.beginPath();c.moveTo(C(z)*r*.3,S(z)*r*.3);c.lineTo(C(z)*r*.7,S(z)*r*.7);c.stroke()}
 c.rotate(-a);c.fillStyle='rgba(30,10,50,.2)';c.beginPath();c.arc(r*.35,r*.4,r,0,7);c.arc(-r*.2,-r*.25,r*1.05,0,7,true);c.fill();c.restore()}
export {createCanvas,shade,limb};
