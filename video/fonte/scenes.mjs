import * as R from './rig.mjs';
const {W,H,INK,RED,BLK,cl,lp,sm,seg,eo,ei,back,rnd,keys,CAST:K,fan,person,ball,ell,run,runBack,flexP,joy,headHands,pray,mix}=R,S=Math.sin,C=Math.cos;
export const T=[0,5.4,9.9,13.3,20.8,23.2,33,36.9,43];
// ---------- torcida
const spr={};for(const team of['fla','riv'])for(let v=0;v<12;v++)for(const up of[0,1]){const k=R.createCanvas(80,110),c=k.getContext('2d');c.translate(40,72);
 const sk=['#c98a5e','#8a5535','#efbd95','#6e4229','#dca078'][v%5];const col=team==='fla'?(v%4===3?'#f3efe8':RED):'#f7f5f1';
 for(const s of[-1,1]){R.limb(c,up?[[s*16,-8],[s*24,-30],[s*(14+v%3*4),-54]]:[[s*17,-6],[s*24,12],[s*15,26]],9,7,sk,2)}
 c.beginPath();c.roundRect(-20,-14,40,52,10);c.fillStyle=col;c.strokeStyle=INK;c.lineWidth=4;c.stroke();c.fill();c.save();c.clip();
 if(team==='fla'){if(col===RED){c.fillStyle=BLK;for(let y=-6;y<40;y+=18)c.fillRect(-22,y,44,9)}else{c.fillStyle=RED;c.fillRect(-22,2,44,8)}}else{c.fillStyle=RED;c.beginPath();c.moveTo(-20,-14);c.lineTo(-6,-14);c.lineTo(20,34);c.lineTo(6,34);c.fill()}c.restore();
 ell(c,0,-26,13,15,sk,2.5);c.fillStyle=v%6===1?RED:['#17100e','#3a2417','#0c0807'][v%3];c.beginPath();c.arc(0,-29,13.6,3.14,0);c.closePath();c.fill();
 c.fillStyle=INK;c.fillRect(-6,-27,3,4);c.fillRect(4,-27,3,4);if(up)ell(c,0,-18,4.5,4,'#5b0d18');spr[team+v+up]=k}
export function stands(c,t,yT,yB,o={}){const{ex=0,sx=0,riv=0,rh=62,z=1,sad=0}=o;
 let g=c.createLinearGradient(0,yT,0,yB);g.addColorStop(0,'#2a1220');g.addColorStop(1,'#4a1b26');c.fillStyle=g;c.fillRect(-300,yT,W+600,yB-yT);
 const n=Math.ceil((yB-yT)/rh)+1,cw=56*z;for(let r=0;r<n;r++){const y=yT+r*rh,sc=z*(.72+.35*r/n),off=-(sx*(.8+.2*r/n));const i0=Math.floor((-60-off)/cw),i1=Math.ceil((W+60-off)/cw);
  for(let i=i0;i<=i1;i++){const h=rnd(i*3.7+r*91.3),h2=rnd(i*9.1+r*17.7);const riva=riv>=1||(((i*cw-740)%3000+3000)%3000)/3000<riv;const e=riva?(sad?0:o.rex??0):ex;const ph=t*(5+h*5)+h2*6.28;const up=rnd(Math.floor(t*(1.3+h)+h2*9)*7.3+i+r*31)<e*.95+.04;const b=-Math.abs(S(ph))*(4+22*e)*z;
   c.drawImage(spr[(riva?'riv':'fla')+Math.floor(h*12)+(up?1:0)],i*cw+off+(h2-.5)*16-40*sc,y+b-72*sc,80*sc,110*sc)}}
 g=c.createLinearGradient(0,yT,0,yB);g.addColorStop(0,'rgba(25,8,40,.62)');g.addColorStop(.6,'rgba(40,10,30,.22)');g.addColorStop(1,'rgba(20,5,20,.45)');c.fillStyle=g;c.fillRect(-300,yT-80,W+600,yB-yT+80)}
export function flag(c,x,y,w,h,t,k=0,pole=1){c.save();c.translate(x,y);c.rotate(.18*S(t*2.4+k));if(pole){c.strokeStyle='#d9c9a8';c.lineWidth=8;c.beginPath();c.moveTo(0,-h*.1);c.lineTo(0,h*2.1);c.stroke()}
 const st=k===9?['#f5f1ea',RED]:k%3===2?[RED,BLK,'#f5f1ea',BLK,RED]:[RED,BLK];const N=16;for(let r=0;r<5;r++){c.beginPath();for(let i=0;i<=N;i++){const u=i/N;c.lineTo(u*w,h*r/5+S(u*6-t*7+k)*h*.09*u*2)}for(let i=N;i>=0;i--){const u=i/N;c.lineTo(u*w,h*(r+1)/5+1+S(u*6-t*7+k)*h*.09*u*2)}c.fillStyle=st[r%st.length];c.fill()}
 c.restore()}
function sky(c,t,y=500){const g=c.createLinearGradient(0,0,0,y);g.addColorStop(0,'#2b3f8f');g.addColorStop(.55,'#c4607a');g.addColorStop(1,'#ffb765');c.fillStyle=g;c.fillRect(-300,-300,W+600,y+320)}
function lights(c,t,y=170){for(const x of[90,W-90]){c.save();c.translate(x,y);c.fillStyle='#241a30';c.fillRect(-7,0,14,330);c.fillRect(-72,-44,144,82);for(let i=0;i<4;i++)for(let j=0;j<2;j++)ell(c,-51+i*34,-22+j*36,13,13,'#fffbe0');const g=c.createRadialGradient(0,0,10,0,0,330);g.addColorStop(0,'rgba(255,248,205,.6)');g.addColorStop(1,'rgba(255,240,190,0)');c.fillStyle=g;c.fillRect(-330,-330,660,660);c.restore()}}
function smoke(c,t,x,y,k,col='255,50,50'){for(let i=0;i<12;i++){const u=(t*.25+i/12+k*.13)%1;c.fillStyle=`rgba(${col},${.3*(1-u)*Math.min(1,u*6)})`;c.beginPath();c.arc(x+S(i*2+t+k)*60*u,y-u*330,30+u*110,0,7);c.fill()}}
export function confetti(c,t,n=140,cols=[RED,'#17141a','#ffcf3a'],o={}){for(let i=0;i<n;i++){const v=230+rnd(i)*330,x=((rnd(i*3.1)*1300+S(t*1.6+i)*60)%1240)-60,y=((rnd(i*7.7)*2100+t*v)%2100)-90;if(o.fall&&y>t*v*1.0)continue;c.save();c.translate(x,y);c.rotate(t*3*(rnd(i+9)-.5)*3+i);const w=S(t*7+i);c.scale(1,Math.abs(w)*.9+.1);const z=1+rnd(i*5)*1.2;c.fillStyle=cols[i%cols.length];c.strokeStyle='rgba(255,255,255,.25)';c.fillRect(-9*z,-14*z*.6,18*z,17*z*.6);if(cols[i%cols.length]==='#17141a')c.strokeRect(-9*z,-14*z*.6,18*z,17*z*.6);c.restore()}}
function speed(c,t,a,ang=0,n=26,col='255,255,255'){c.save();c.translate(W/2,H/2);c.rotate(ang);for(let i=0;i<n;i++){const y=(rnd(i*4.4)-.5)*2100,l=240+rnd(i)*560,x=1500-((t*3800+rnd(i*8)*3000)%3300);c.fillStyle=`rgba(${col},${a*(.25+.5*rnd(i*6))})`;c.beginPath();c.moveTo(x,y);c.lineTo(x+l,y-3);c.lineTo(x+l,y+5);c.fill()}c.restore()}
function burst(c,t,x,y,a){c.save();c.translate(x,y);for(let i=0;i<30;i++){const g=i*.2094+rnd(i+Math.floor(t*14))*.1,r=560+rnd(i*2+Math.floor(t*14))*260;c.fillStyle=`rgba(255,245,215,${a*.5})`;c.beginPath();c.moveTo(C(g)*r,S(g)*r);c.lineTo(C(g-.028)*1700,S(g-.028)*1700);c.lineTo(C(g+.028)*1700,S(g+.028)*1700);c.fill()}c.restore()}
function vig(c,a=.55){const g=c.createRadialGradient(W/2,H/2,520,W/2,H/2,1180);g.addColorStop(0,'rgba(10,0,15,0)');g.addColorStop(1,`rgba(10,0,15,${a})`);c.fillStyle=g;c.fillRect(0,0,W,H)}
export function cam(c,x,y,z,rot,f){c.save();c.translate(W/2,H/2);c.rotate(rot||0);c.scale(z,z);c.translate(-x,-y);f();c.restore()}
const shake=(t,a)=>[S(t*71)*a,C(t*57)*a];
// ---------- HUD e texto
function hud(c,t,a,b,clock,flip,who){const y=128;c.save();c.translate(W/2,y);const p=flip>=0?1+.28*S(cl(flip/.5)*3.14):1;c.scale(p,p);c.lineJoin='round';
 c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.roundRect(-322,-38,644,92,18);c.fill();c.fillStyle='#17141a';c.beginPath();c.roundRect(-322,-46,644,92,18);c.fill();c.save();c.clip();
 c.fillStyle=RED;c.fillRect(-322,-46,12,92);c.fillRect(310,-46,12,92);c.restore();
 c.textBaseline='middle';c.textAlign='center';c.fillStyle='#fff';c.font='44px Barlow';c.fillText('FLAMENGO',-196,3);c.fillText('RIVER',182,3);
 c.fillStyle='#fff';c.beginPath();c.roundRect(-84,-38,168,76,10);c.fill();
 const dg=(v,x,on)=>{c.save();c.beginPath();c.rect(x-36,-38,72,76);c.clip();c.font='60px Anton';c.fillStyle=on?RED:INK;if(on&&flip<.35){const u=eo(flip/.35);c.fillStyle=INK;c.fillText(v-1,x,2+u*80);c.fillStyle=RED;c.fillText(v,x,2-80+u*80)}else c.fillText(v,x,2);c.restore()};
 dg(a,-48,flip>=0&&who===0);dg(b,48,flip>=0&&who===1);c.fillStyle=INK;c.font='40px Barlow';c.fillText('x',0,0);
 c.fillStyle=RED;c.beginPath();c.roundRect(-82,54,164,46,10);c.fill();c.fillStyle='#fff';c.font='36px Barlow';c.fillText(clock,0,79);c.restore()}
export function text(c,t,lines,y,sz,o={}){const{col='#fff',out=INK,t0=0,t1=99,lh=1.2,hl={}}=o;const u=t-t0;if(u<0||t>t1)return;const fade=cl((t1-t)/.2);c.save();c.globalAlpha=fade;c.textAlign='left';c.textBaseline='middle';c.lineJoin='round';c.font=`${sz}px Anton`;let n=0;
 lines.forEach((ln,li)=>{const ws=ln.split(' ');const sp=sz*.24,wd=ws.map(w=>c.measureText(w).width),tot=wd.reduce((a,b)=>a+b,0)+sp*(ws.length-1);let x=W/2-tot/2;ws.forEach((w,i)=>{const q=(u-n*.075-(o.ld||0)*li)/.32;n++;if(q>0){const z=q<1?back(q):1;c.save();c.translate(x+wd[i]/2,y+li*sz*lh+(1-cl(q*1.4))*50);c.scale(z,z);c.globalAlpha=fade*cl(q*3);c.strokeStyle=out;c.lineWidth=sz*.24;c.strokeText(w,-wd[i]/2,0);c.fillStyle=(hl[li]||col);c.fillText(w,-wd[i]/2,0);c.restore()}x+=wd[i]+sp})});c.restore()}
function gol(c,t,t0,sz=290){const u=t-t0;if(u<0||u>1.9)return;const z=back(u/.3)*(1+.03*S(t*30)),a=cl((1.9-u)/.25);c.save();c.globalAlpha=a;c.translate(W/2,1560);c.rotate(-.06+.02*S(t*20));c.scale(z,z);c.textAlign='center';c.textBaseline='middle';c.font=`${sz}px Anton`;c.lineJoin='round';c.strokeStyle=INK;c.lineWidth=52;c.strokeText('GOOOL!',0,0);c.strokeStyle='#fff';c.lineWidth=20;c.strokeText('GOOOL!',0,0);const g=c.createLinearGradient(0,-130,0,130);g.addColorStop(0,'#ffe25a');g.addColorStop(1,'#ff9d1e');c.fillStyle=g;c.fillText('GOOOL!',0,0);c.restore()}
// ---------- campo em perspectiva
const mk=(x,y,z,f=1500,hor=780)=>({x,y,z,f,hor,p(X,Y,Z){const s=f/Math.max(.4,Z-this.z);return[W/2+(X-this.x)*s,hor+(this.y-Y)*s,s]}});
function poly(c,k,pts,col){c.beginPath();for(const p of pts){const q=k.p(...p);c.lineTo(q[0],q[1])}c.closePath();c.fillStyle=col;c.fill()}
function boards(c,k,z,t){const a=k.p(0,1,z),b=k.p(0,0,z);const h=b[1]-a[1];c.fillStyle='#1b1730';c.fillRect(-200,a[1],W+400,h);c.font=`${h*.7}px Anton`;c.textBaseline='middle';c.textAlign='left';const w=h*13;let i=Math.floor((k.x*a[2]-W)/w);for(;i*w-k.x*a[2]+W/2<W+200;i++){const x=i*w-k.x*a[2]+W/2;c.fillStyle=i&1?'#8e1220':'#1b1730';c.fillRect(x,a[1],w,h);c.fillStyle=i&1?'#fff':'#ffcf3a';c.fillText(i&1?'FINAL 2019':'LIMA · 23.11',x+h*1.6,a[1]+h*.54)}}
function goalField(c,k,t,o={}){sky(c,t,420);lights(c,t);const by=k.p(0,1,9)[1];stands(c,t,330,by+30,{ex:o.ex??.25,rex:o.rex??.1,riv:o.riv??.3,sx:k.x*18});flag(c,120,400,210,130,t,0);flag(c,760,380,230,140,t,1);if(o.smoke){smoke(c,t,200,by,1);smoke(c,t,890,by,3)}
 boards(c,k,9,t);const z1=k.z+.8;for(let i=0;i<14;i++){const a=9-i*3;if(a<z1)break;poly(c,k,[[-60,0,a],[60,0,a],[60,0,Math.max(z1,a-3)],[-60,0,Math.max(z1,a-3)]],i&1?'#3fa34d':'#349443')}
 const L=(x0,z0,x1,z1_)=>{const w=.07;if(z0===z1_)poly(c,k,[[x0,0,z0-w],[x1,0,z0-w],[x1,0,z0+w],[x0,0,z0+w]],'rgba(255,255,255,.92)');else poly(c,k,[[x0-w,0,z0],[x0+w,0,z0],[x0+w,0,z1_],[x0-w,0,z1_]],'rgba(255,255,255,.92)')};
 L(-34,0,34,0);L(-9.1,0,-9.1,-5.5);L(9.1,0,9.1,-5.5);L(-9.1,-5.5,9.1,-5.5);const zz=Math.max(z1,-16.5);L(-20,0,-20,zz);L(20,0,20,zz);if(zz===-16.5)L(-20,-16.5,20,-16.5);const q=k.p(0,0,-11);if(-11>z1)ell(c,q[0],q[1],q[2]*.14,q[2]*.05,'#fff')}
function net(c,k,t,hit){const G=3.66,N=26,M=11,dep=2.2;const disp=(x,y)=>{if(!hit||t<hit.t)return 0;const u=t-hit.t,d=(x-hit.x)**2+(y-hit.y)**2;return 1.35*Math.exp(-d/1.5)*Math.exp(-u*1.5)*Math.abs(C(u*5.5))*Math.min(1,u*14)+.1*S(x*3+u*16)*Math.exp(-u*2)};
 const pt=(x,y)=>{const z=dep*(1-.45*y/2.44)+disp(x,y);return k.p(x,y,z)};c.strokeStyle='rgba(255,255,255,.62)';c.lineWidth=1.8;
 c.beginPath();for(let i=0;i<=N;i++){for(let j=0;j<=M;j++){const p=pt(-G+2*G*i/N,2.44*j/M);c[j?'lineTo':'moveTo'](p[0],p[1])}}for(let j=0;j<=M;j++)for(let i=0;i<=N;i++){const p=pt(-G+2*G*i/N,2.44*j/M);c[i?'lineTo':'moveTo'](p[0],p[1])}
 for(const s of[-1,1])for(let j=0;j<=8;j++){const y=2.44*j/8,a=k.p(s*G,y,0),b=pt(s*G,y);c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1])}for(let i=0;i<=N;i++){const a=k.p(-G+2*G*i/N,2.44,0),b=pt(-G+2*G*i/N,2.44);c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1])}c.stroke()}
function posts(c,k){const a=k.p(-3.66,0,0),b=k.p(-3.66,2.44,0),d=k.p(3.66,2.44,0),e=k.p(3.66,0,0);c.lineJoin='round';c.lineCap='round';for(const[w,col]of[[.24,INK],[.15,'#fff']]){c.strokeStyle=col;c.lineWidth=w*a[2];c.beginPath();for(const p of[a,b,d,e])c.lineTo(p[0],p[1]);c.stroke()}}
const PS=2.25/416;
function put(c,k,x,z,ch,pose){const p=k.p(x,0,z);person(c,p[0],p[1],p[2]*PS,ch,pose)}
function bal(c,k,path,t,o={}){const[x,y,z]=path(t);const n=o.trail||0;for(let i=n;i>0;i--){const q=path(t-i*(o.dt||.018));const p=k.p(...q);c.fillStyle=`rgba(${o.col||'255,240,170'},${.5*(1-i/n)})`;c.beginPath();c.arc(p[0],p[1],p[2]*.2*(1-.6*i/n),0,7);c.fill()}
 const g=k.p(x,0,z),p=k.p(x,y,z);ell(c,g[0],g[1],p[2]*.2,p[2]*.05,'rgba(4,26,8,.35)');ball(c,p[0],p[1]-p[2]*.02,p[2]*.19,(o.spin??9)*t)}
const pth=ks=>t=>{if(t<=ks[0][0])return ks[0].slice(1,4);for(let i=1;i<ks.length;i++)if(t<ks[i][0]){const a=ks[i-1],b=ks[i],u=(t-a[0])/(b[0]-a[0]),h=b[4]||0;return[lp(a[1],b[1],u),lp(a[2],b[2],u)+h*4*u*(1-u),lp(a[3],b[3],u)]}return ks.at(-1).slice(1,4)};
const val=(t,...k)=>keys(t,k);
function side(c,k,t,o={}){sky(c,t,420);lights(c,t);const by=k.p(0,1,14)[1];stands(c,t,330,by+40,{ex:o.ex??.2,rex:o.rex??.15,riv:o.riv??.3,sx:k.x*46,z:1.1,rh:66});flag(c,((300-k.x*46)%1500+1500)%1500-200,390,220,130,t,o.fl??0);flag(c,((1000-k.x*46)%1500+1500)%1500-200,400,220,130,t,o.fl??2);boards(c,k,14,t);
 c.fillStyle='#349443';const g=k.p(0,0,14)[1];c.fillRect(-200,g,W+400,H);const zn=k.z+1.2;for(let i=Math.floor((k.x-40)/5);i<(k.x+40)/5;i++)if(i&1)poly(c,k,[[i*5,0,14],[i*5+5,0,14],[i*5+5,0,zn],[i*5,0,zn]],'#3fa34d');poly(c,k,[[k.x-40,0,12],[k.x+40,0,12],[k.x+40,0,12.25],[k.x-40,0,12.25]],'rgba(255,255,255,.9)');
 for(let i=Math.floor((k.x-6)*2);i<(k.x+6)*2;i++){const q=k.p(i/2+rnd(i)*.4,0,-1.6-rnd(i*2)*1.6);if(q[1]>g){c.strokeStyle='#2a7d38';c.lineWidth=4;c.beginPath();c.moveTo(q[0]-8,q[1]-16);c.lineTo(q[0],q[1]);c.lineTo(q[0]+8,q[1]-18);c.stroke()}}}
// chute lateral: u -1 armando .. 0 contato .. 1 fim ; perna i
const kick=(t,tc,d,i=1,o={})=>{const j=1-i,mkp=(a,b,ln,aa)=>{const l=[];l[i]=a.map(v=>v*d);l[j]=b.map(v=>v*d);const ar=[];ar[j]=aa[0].map(v=>v*d);ar[i]=aa[1].map(v=>v*d);return{lean:ln*d,turn:.95*d,legs:l,arms:ar,face:{mouth:'grit',brow:1}}};
 return{...keys(t,[[tc-.42,mkp([.2,-.2],[-.25,-.5],.12,[[.4,1.2],[-.4,.6]])],[tc-.16,mkp([-1.05,-2.3],[.2,.05],.05,[[1.5,1.9],[-1,-.3]])],[tc,mkp([.35,.25],[-.05,-.15],-.02,[[.2,.6],[-.7,-.2]])],[tc+.16,mkp([1.45,1.4],[-.2,-.25],-.22,[[-1,-.6],[1,1.6]])],[tc+.6,mkp([.5,.1],[-.2,-.35],.05,[[-.3,.2],[.4,1]])]]),...o}};
// chute visto de costas; lado i (0 = pé esquerdo)
const kickBack=(t,tc,i,sl=1,o={})=>{const q=i?1:-1,l=(a,b)=>{const r=[];r[i]=a;r[1-i]=b;return r};
 return{back:1,...keys(t,[[tc-.6*sl,{legs:l([q*.15,q*.1],[-q*.1,0]),lf:l(1,1),sf:l(1,1),arms:[[-.5,-.2],[.5,.2]],lean:0}],[tc-.18*sl,{legs:l([q*.6,q*.35],[-q*.18,-q*.05]),lf:l(.8,1),sf:l(.45,1),arms:[[-1.5,-1.3],[1.5,1.3]],lean:-q*.14}],[tc,{legs:l([-q*.05,-q*.12],[-q*.22,-q*.1]),lf:l(1,1),sf:l(1,1),arms:[[-1.1,-1],[1.1,1]],lean:-q*.2}],[tc+.18*sl,{legs:l([-q*.5,-q*.8],[-q*.2,-q*.1]),lf:l(.75,1),sf:l(.75,1),arms:[[-1.5,-1.6],[1.2,1.5]],lean:-q*.16}],[tc+.7*sl,{legs:l([q*.15,q*.1],[-q*.12,0]),lf:l(1,1),sf:l(1,1),arms:[[-.7,-.4],[.7,.4]],lean:0}]]),...o}};
const dive=(u,d)=>({turn:.35*d,rot:d*lp(0,1.35,sm(u)),lift:S(cl(u)*3.14)*130-118*sm(u),arms:[[lp(-.7,-3.0,sm(u*1.4)),lp(-.9,-3.1,sm(u*1.4))],[lp(.7,3.0,sm(u*1.4)),lp(.9,3.1,sm(u*1.4))]],legs:[[-.35,-.1-.5*u],[.35,.1+.4*u]],face:{mouth:'o',eye:1.25,brow:-.6,open:1.1}});
const ready=(t,o={})=>({arms:[[-.8,-.3+.1*S(t*6)],[.8,.3-.1*S(t*6)]],legs:[[-.45,.1],[.45,-.1]],lift:6*Math.abs(S(t*6)),face:{brow:.7,eye:1.1},...o});
const guard=(t,o={})=>({back:0,arms:[[-.9,-.5],[.9,.5]],legs:[[-.35,0],[.35,0]],lift:5*Math.abs(S(t*7)),face:{brow:.8,mouth:'grit'},...o});
// placa de câmera lenta
const bars=(c,a)=>{c.fillStyle='#0a0508';c.fillRect(0,0,W,a*232);c.fillRect(0,H-a*150,W,a*150)};
// ---------- cenas
function fansBg(c,t,ex,o={}){stands(c,t,-40,H+120,{ex,rh:120,z:1.9,riv:0,...o})}
function s1(c,t){
 if(t<1.7){const u=eo(t/1.9);cam(c,W/2,lp(960,860,u),lp(1,1.28,u),0,()=>{sky(c,t,620);lights(c,t,260);
   // estádio aberto
   stands(c,t,520,960,{ex:.45,rh:42,z:.62,riv:.33,rex:.4,sx:t*20});for(let i=0;i<5;i++)flag(c,60+i*225,560+40*(i%2),130,80,t,i);smoke(c,t,230,800,1);smoke(c,t,480,820,5);
   const k=mk(0,9,-34,1500,760);boards(c,k,20,t);const g=k.p(0,0,20)[1];c.fillStyle='#349443';c.fillRect(-200,g,W+400,H);for(let i=-14;i<14;i++)if(i&1)poly(c,k,[[i*5,0,20],[i*5+5,0,20],[i*5+5,0,-30],[i*5,0,-30]],'#3fa34d');poly(c,k,[[-.12,0,20],[.12,0,20],[.12,0,-31],[-.12,0,-31]],'rgba(255,255,255,.9)');c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=6;const q=k.p(0,0,0);c.beginPath();c.ellipse(q[0],q[1],q[2]*9.15,q[2]*2.6,0,0,7);c.stroke();
   const f=['gabi','bruno','arra','diego','gerson','everton'],r=['borre','pratto','pinola','enzo','casco','quarta'];for(let i=0;i<6;i++){put(c,k,-1.6-i*1.75,-1-i*.9,K[f[i]],run(t*9+i,1,{lift:4}));put(c,k,1.6+i*1.75,-1-i*.9,K[r[i]],run(t*9+i+2,-1,{lift:4}))}ball(c,q[0],q[1]-10,14,0)});
  text(c,t,['LIMA, 23.11.2019'],1500,92,{t0:.15,t1:1.6,col:'#ffcf3a'})}
 else{const u=t-1.7,z=lp(1.02,1.28,sm(u/3.7));cam(c,W/2,lp(960,890,sm(u/3.7)),z,.012*S(u*1.3),()=>{fansBg(c,t,.12);flag(c,40,300,300,190,t,0);flag(c,770,240,300,190,t,1);
   person(c,150,1690,2.1,fan(5),pray(t+1,{noShadow:1}));person(c,950,1700,2.1,fan(3),{noShadow:1,armsFront:1,ha:[[-5,-140,-1],[30,-60,-1]],face:{brow:-1,mouth:'o',open:.5,gx:-1},turn:-.2});
   person(c,540,2360,3.7,fan(0,{hair:'quiff',beard:'stub',bc:'#4b3022'}),headHands(t,{noShadow:1,turn:.12*S(t*1.4),face:{mouth:S(t*2)>-.2?'grit':'sad',brow:-1,eye:(t%1.9)<.1?.05:1.12,sweat:t,gx:S(t*2.4)}}))});vig(c,.6);
  text(c,t,['NINGUÉM IMAGINAVA','O QUE ESTAVA POR VIR…'],1570,98,{t0:2.1,t1:5.3,hl:{1:'#ffcf3a'}})}}
function s2(c,t){
 if(t<2.75){const k=mk(val(t,[0,.8],[1.3,.3],[2.7,.4]),3,val(t,[0,-15.5],[1.2,-14],[2.7,-11.5]));const hitT=1.95,tc=1.62;
  const b=pth([[0,-9,.2,-7.5],[.75,1.5,.19,-7.2,.25],[1.2,1.2,.19,-6.9],[tc,1.25,.19,-6.8],[hitT,-2.5,.75,2.1,.2],[2.25,-2.5,.2,1.5],[2.8,-2.3,.2,1.2]]);const[sx,sy]=t>hitT?shake(t,14*Math.exp(-(t-hitT)*4)):[0,0];
  cam(c,W/2+sx,H/2+sy,1,0,()=>{goalField(c,k,t,{ex:.15,riv:.55,rex:t>hitT?1:.3});if(t>hitT)bal(c,k,b,t);net(c,k,t,{x:-2.5,y:.75,t:hitT});
   put(c,k,val(t,[0,.2],[1.6,.1],[2.05,-1.5]),-.6,K.alves,t<1.66?ready(t):dive(seg(t,1.66,2.4),-1));posts(c,k);
   put(c,k,-3.8,-3,K.felipe,guard(t));put(c,k,val(t,[0,3.6],[1.5,2.8]),-4.4,K.arao,t<1.5?run(t*13,-1):guard(t,{face:{mouth:'o',brow:-1}}));
   if(t<=hitT)bal(c,k,b,t,{trail:t>tc?14:5});
   put(c,k,val(t,[0,3.4],[.8,1.75],[1.6,1.55],[2.7,1.3]),-7.3,K.borre,t<.75?runBack(t*14):kickBack(t,tc,0,1))});
  hud(c,t,0,t>hitT+.15?1:0,"14'",t>hitT+.15?t-hitT-.15:-1,1);if(t>hitT)burst(c,t,W/2,900,.6*cl(1-(t-hitT)*2.5))}
 else{const u=t-2.75;const k=mk(u*2.2,2.2,-6.2,1500,900);cam(c,W/2,H/2+20,1.02+.05*u,-.02,()=>{side(c,k,t,{ex:.05,riv:1,rex:1,fl:9});
   put(c,k,u*2.2-1.9,1.2,K.pratto,run(t*13+2,1,{face:{mouth:'shout',brow:-.2}}));put(c,k,u*2.2+1.9,1.4,K.enzo,joy(t,1,{turn:-.5}));
   put(c,k,u*2.2+.05,-.6,K.borre,{...run(t*12,1),turn:.45,arms:[[-1.75+.15*S(t*12),-2+.2*S(t*9)],[1.75-.15*S(t*12),2-.2*S(t*9)]],face:{mouth:'shout',open:1.1,brow:-.1,happy:1}})});
  confetti(c,t,40,['#fff',RED]);hud(c,t,0,1,"14'",-1)}}
function s3(c,t){
 if(t<1.25){const m=Math.min(88,Math.floor(lp(14,88.99,eo(t/1.0))));fansBg(c,t,.05);c.fillStyle='rgba(12,4,20,.55)';c.fillRect(0,0,W,H);const z=1+.06*t+(t>1?.05*S((t-1)*25):0);cam(c,W/2,H/2,z,0,()=>{
   c.save();c.translate(540,900);c.fillStyle='#0d0b12';c.strokeStyle='#4b4558';c.lineWidth=16;c.beginPath();c.roundRect(-430,-400,860,800,40);c.stroke();c.fill();c.fillStyle='rgba(255,255,255,.04)';for(let y=-390;y<390;y+=12)c.fillRect(-425,y,850,4);
   c.textAlign='center';c.textBaseline='middle';c.font='70px Barlow';c.fillStyle='#fff';c.fillText('FLAMENGO 0 x 1 RIVER',0,-318);
   c.shadowColor='#ff3030';c.shadowBlur=45;c.fillStyle='#ff4a3d';c.font='390px Anton';c.fillText(m+"'",15,25);c.shadowBlur=0;
   c.lineWidth=22;c.lineCap='round';c.strokeStyle='#3a2030';c.beginPath();c.moveTo(-340,300);c.lineTo(340,300);c.stroke();c.strokeStyle='#ff4a3d';c.beginPath();c.moveTo(-340,300);c.lineTo(-340+680*m/90,300);c.stroke();c.restore()})}
 else{const u=t-1.25,x=lp(330,1010,sm(u/2.2));cam(c,x+210-0,960,1.12,.01*S(t),()=>{c.save();stands(c,t,-40,H+120,{ex:.04,rh:120,z:1.9});stands(c,t,-40,H+120,{ex:.04,rh:120,z:1.9,sx:0});c.restore();c.save();c.translate(1080,0);stands(c,t,-40,H+120,{ex:.04,rh:120,z:1.9,sx:1080});c.restore();
   person(c,820,1700,2.2,fan(3),pray(t+2,{noShadow:1}));person(c,1240,1690,2.2,fan(8),headHands(t+3,{noShadow:1}));
   person(c,430,2210,3.2,fan(0,{hair:'quiff',beard:'stub',bc:'#4b3022'}),headHands(t,{noShadow:1,face:{mouth:'sad',brow:-1,eye:1.1,sweat:t,tear:t,gx:S(t*3)}}));
   person(c,1020,2230,3.2,fan(2,{hair:'long',hc:'#3a2417',beard:'none'}),pray(t,{noShadow:1,face:{mouth:S(t*13)>0?'neutral':'o',open:.5,brow:-1,eye:.05,tear:t}}));
   person(c,1560,2210,3.2,fan(1,{hat:1}),{noShadow:1,hat:1,armsFront:1,ha:[[-8,-146+3*S(t*22),-1],[12,-144+3*S(t*22+1),-1]],face:{mouth:'grit',brow:-1,eye:1.25,sweat:t+.4,gx:-S(t*4)},turn:-.15})});vig(c,.65);
  hud(c,t,0,1,"88'",-1);text(c,t,['AINDA DAVA TEMPO?'],1600,128,{t0:1.45,t1:3.35,col:'#ffcf3a'})}}
function s4(c,t){
 if(t<1.45){const px=val(t,[0,0],[.75,3.2],[1.45,4.3]);const k=mk(val(t,[0,.6],[1.45,3.4]),2.2,-6,1500,900);
  // Pratto conduz para a esquerda (ataque do River) ; Arrascaeta desarma
  const X=6-px;const kk=mk(val(t,[0,5.4],[.75,2.7],[1.45,3.9]),2.2,-5.6,1500,900);side(c,kk,t,{ex:.12});const tk=.72;
  put(c,kk,X-3.4,3.5,K.gerson,run(t*12,1));
  const lost=seg(t,tk,tk+.35);
  put(c,kk,X-.35*lost,.35,K.pratto,mix(run(t*13,-1),{lean:.25,turn:-.9,arms:[[-1.8,-2.2],[1.9,2.3]],legs:[[-.7,-.2],[.5,-.3]],face:{mouth:'o',brow:-1,eye:1.3,open:1.1}},lost));
  const ax=val(t,[0,-1.6],[tk,1.95],[1.0,2.5],[1.45,4.2]);
  put(c,kk,ax,-.35,K.arra,t<.5?run(t*13,1):mix({lean:-.35,turn:.95,legs:[[.95,.1],[1.45,1.4]],arms:[[-1.3,-.9],[-.6,.2]],face:{mouth:'grit',brow:1}},run(t*13,1),seg(t,.95,1.2)));
  const b=pth([[0,5.3,.19,-.2],[tk,X<9?2.15:0,.19,-.35],[1.05,.6,.19,-.2,.3],[1.45,-1.5,.19,.2,.2]]);bal(c,kk,t<tk?q=>[6-val(Math.min(q,.75),[0,0],[.75,3.2])-.75+.12*S(q*13),.19,-.1]:q=>{const u=seg(q,tk,1.45);return[lp(2.12,5.6,u),.19+.35*S(u*3.14),-.1]},t,{trail:t>tk?8:0});
  if(t>tk&&t<tk+.3){const p=kk.p(2.1,.2,-.4);for(let i=0;i<10;i++){const a=i*.63,r=(t-tk)*900;c.strokeStyle=`rgba(255,240,150,${1-(t-tk)/.3})`;c.lineWidth=9;c.beginPath();c.moveTo(p[0]+C(a)*r*.4,p[1]+S(a)*r*.4);c.lineTo(p[0]+C(a)*r*.7,p[1]+S(a)*r*.7);c.stroke()}}
  hud(c,t,0,1,"88'",-1)}
 else if(t<3.15){const u=t-1.45,x=u*9;const k=mk(x+val(u,[0,1.2],[1.7,.2]),2.0,-5.4,1500,920);const[sx,sy]=shake(t,3);cam(c,W/2+sx,H/2+sy,1.02+.06*u,-.03,()=>{side(c,k,t,{ex:.35});speed(c,t,.5);
   put(c,k,x+val(u,[0,3.6],[.55,.75],[1.1,-1.9],[1.7,-4]),.9,K.montiel,u<.5?run(t*13,-1):{lean:-.5,turn:.8,legs:[[1,.4],[1.4,1.2]],arms:[[-1.8,-2],[1.4,1.9]],face:{mouth:'o',brow:-1,eye:1.2}});
   put(c,k,x-1.6-u*1.1,1.6,K.enzo,run(t*15,1,{face:{mouth:'grit',brow:1}}));
   put(c,k,x,0,K.bruno,u<1.32?run(t*17,1,{lean:.3}):kick(u,1.48,1,1));
   const bb=q=>{const w=q-1.45;return w<1.48?[x*0+w*9+.85+.25*S(w*17),.19,-.15]:[1.48*9+1+(w-1.48)*22,.19+(w-1.48)*1.2,-.1+(w-1.48)*6]};bal(c,k,bb,t,{trail:u>1.48?12:7})});
  hud(c,t,0,1,"88'",-1)}
 else if(t<4.35){const u=t-3.15;const k=mk(val(u,[0,-1.0],[.7,.2],[1.2,1.5]),2.1,-5.0,1500,920);cam(c,W/2,H/2,1+.05*u,0,()=>{side(c,k,t,{ex:.45});put(c,k,2.9,2.8,K.quarta,guard(t,{turn:-.6}));put(c,k,val(u,[0,3.6],[.8,1.9],[1.2,1.8]),1.0,K.casco,u<.7?run(t*13,-1):{lean:-.3,turn:-.9,legs:[[-1.3,-1.1],[.5,-.4]],arms:[[-1.7,-2],[1.6,2]],face:{mouth:'grit',brow:1}});
   put(c,k,val(u,[0,-1.8],[.45,-.2],[1.2,.2]),0,K.arra,u<.4?run(t*15,1):kick(u,.86,1,1));
   bal(c,k,q=>{const w=q-3.15;return w<.45?[lp(-4,.75,w/.45),.19,-.1]:w<.86?[.78+(w-.45)*.3,.19,-.15]:[.9+(w-.86)*17,.19,-.1]},t,{trail:10})});if(u>.86)speed(c,t,.4);hud(c,t,0,1,"89'",-1)}
 else{// gol 1: câmera atrás; bola rasteira da esquerda p/ direita
  const u=t-4.35,tc=.95,hit=1.18;const k=mk(val(u,[0,-1.4],[.9,1],[3,.9]),2.9,val(u,[0,-13.5],[.9,-10.6],[3,-11.2]));const[sx,sy]=u>hit?shake(t,22*Math.exp(-(u-hit)*3)):[0,0];
  const b=pth([[-.3,-9,.19,-3.6],[tc,2.15,.19,-2.9],[hit,1.7,.7,2.0,.1],[1.5,1.6,.19,1.3],[3,1.5,.19,1.2]]);
  cam(c,W/2+sx,H/2+sy,1,0,()=>{goalField(c,k,t,{ex:u>hit?1:.4,riv:.2,smoke:u>hit});if(u>hit)bal(c,k,b,u);net(c,k,u,{x:1.7,y:.7,t:hit});
   put(c,k,val(u,[0,-1.8],[.8,-.4],[1.3,.6]),-.5,K.armani,u<.75?ready(t,{turn:-.3}):dive(seg(u,.75,1.55),1));posts(c,k);
   put(c,k,val(u,[0,-1.4],[.7,-.6],[1.2,-.1]),-3.3,K.pinola,u>hit+.45?headHands(t,{face:{mouth:'sad',brow:-1}}):u<.25?guard(t):{lean:.35,turn:.8,legs:[[-.6,-.9],[1.35,1.3]],arms:[[-1.8,-2],[1.4,1.8]],face:{mouth:'grit',brow:1}});
   if(u<=hit)bal(c,k,b,u,{trail:14});
   if(u<hit+.35)put(c,k,val(u,[0,4.6],[.8,2.75],[1.3,2.3]),-3.6,K.gabi,u<.55?runBack(t*15):kickBack(u,tc,0,.8));
   else{const v=u-hit-.35;put(c,k,2.1-v*.45,-3.6-v*1.1,K.gabi,joy(t,0,{face:{mouth:'shout',open:1.15,brow:.2}}));}
   put(c,k,val(u,[0,-5.4],[1,-3.6]),-6,K.arra,u<hit?runBack(t*13):{...joy(t,2),back:1})});
  hud(c,t,u>hit+.15?1:0,1,"89'",u>hit+.15?u-hit-.15:-1,0);if(u>hit){burst(c,t,W/2,900,.8*cl(1-(u-hit)*1.5));gol(c,u,hit+.12)}}}
function jumpCrowd(c,t,y,s,n,o=0){for(let i=0;i<n;i++)person(c,(i+.5)*W/n+(o?W/n/2:0),y,s,fan(i*3+o*2+(i%2?1:0),{hat:0}),joy(t,i+o*3,{noShadow:1,hat:i%3===1,turn:.2*S(i*3)}))}
function s5(c,t){fansBg(c,t,1);smoke(c,t,140,1300,1);smoke(c,t,950,1300,4);flag(c,30,250,330,200,t,0);flag(c,740,260,330,200,t,2);jumpCrowd(c,t,1560,1.5,5);jumpCrowd(c,t,1770,1.75,4,1);c.fillStyle='rgba(30,0,20,.28)';c.fillRect(0,0,W,H);burst(c,t,540,960,.5);
 const z=lp(1.18,1,eo(t/.5))+.04*t;cam(c,W/2,960,z,.02*S(t*3),()=>person(c,540,2130,3.55,K.gabi,flexP(t,{noShadow:1,lift:14*Math.abs(S(t*9)),turn:.12*S(t*3),ht:.05*S(t*4.5),face:{mouth:t%1.3<.75?'shout':'grit',open:1.1,brow:.9,eye:1.05}})));
 confetti(c,t,60);hud(c,t,1,1,"89'",-1);text(c,t,['O FLAMENGO EMPATA!','MAS AINDA NÃO ACABOU…'],1590,100,{t0:.2,t1:2.35,hl:{0:'#ffcf3a'}})}
const smt=(t)=>t<6.2?t:t; 
function s6(c,t){const ck="90+2'";
 if(t<1.75){const k=mk(val(t,[0,-.7],[1.1,.6],[1.75,1.3]),2.1,val(t,[0,-5.8],[1.2,-4.9]),1500,920);const tc=1.22;cam(c,W/2,H/2,1,.015,()=>{side(c,k,t,{ex:.45});put(c,k,-3+t*.6,4,K.arao,run(t*9,1));put(c,k,3.6-t*.5,3.4,K.enzo,run(t*12,-1));
   put(c,k,val(t,[0,-1],[1,-.05],[1.75,.3]),0,K.diego,t<.8?run(t*11,1,{lean:.1}):kick(t,tc,1,1));bal(c,k,q=>q<.4?[lp(4,.75,q/.4),.19,-.1]:q<tc?[.75+(q-.4)*.22,.19,-.12]:[.95+(q-tc)*13,.2+(q-tc)*13,-.1],t,{trail:12})});if(t>tc)speed(c,t,.35,-.75);hud(c,t,1,1,ck,-1)}
 else if(t<3.35){// bola no alto
  const u=t-1.75,q=u/1.6;const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#24387f');g.addColorStop(.55,'#b9587a');g.addColorStop(1,'#ffb765');c.fillStyle=g;c.fillRect(0,0,W,H);
  for(let i=0;i<7;i++){const x=1500-((u*(500+i*130)+i*420)%2100);c.fillStyle='rgba(255,225,215,.35)';for(let j=0;j<4;j++){c.beginPath();c.ellipse(x+j*70,260+i*150+S(j*2)*22,95,42,0,0,7);c.fill()}}
  const rise=lp(1500,1080,S(q*3.14));c.save();c.translate(0,rise-1080);stands(c,t,1250,2500,{ex:.55,rh:60,z:1,sx:u*900,riv:.25});for(let i=0;i<4;i++)flag(c,((i*420-u*900)%1700+1700)%1700-250,1240,200,120,t,i);c.restore();speed(c,t,.6,lp(-.45,.45,q));
  const by=lp(980,880,S(q*3.14))-60,bx=540+30*S(u*4);for(let i=22;i>0;i--){const a=lp(-.5,.5,q),x=bx-C(a)*i*30,y=by-S(a)*i*30+i*i*.5;c.fillStyle=`rgba(255,226,110,${.42*(1-i/22)})`;c.beginPath();c.arc(x,y,128*(1-i/26),0,7);c.fill()}
  ball(c,bx,by,150+25*S(q*3.14),t*11);hud(c,t,1,1,ck,-1)}
 else if(t<4.75){// disputa Gabigol x Pinola
  const u=t-3.35;const k=mk(val(u,[0,.1],[1.4,.55]),2.3,val(u,[0,-5.2],[.7,-4.3],[1.4,-4.8]),1500,1010);const tt=.72;const[sx,sy]=u>tt?shake(t,16*Math.exp(-(u-tt)*5)):[0,0];const up=S(cl((u-.32)/.75)*3.14);
  cam(c,W/2+sx,H/2+sy,1,0,()=>{side(c,k,t,{ex:.5});const jp=(d,o)=>u<.32?run(t*12,d):{turn:.75*d,lift:up*170,lean:d*.06-d*.12*seg(u,.7,.95),arms:[[-1.25-.4*up,-1.9],[1.25+.4*up,1.9]],legs:[[-.35,-.9*up-.1],[.3,-.6*up+.1]],ht:-d*.12,...o};
   put(c,k,val(u,[0,2.3],[.35,.95],[1.4,1.25]),.1,K.pinola,jp(-1,{face:{mouth:'grit',brow:1,gy:-1,eye:1.1}}));put(c,k,val(u,[0,-2.1],[.35,-.45],[1.4,-.35]),-.1,K.gabi,jp(1,{face:{mouth:'grit',brow:1,gy:-1,eye:1.1}}));
   bal(c,k,pth([[0,-3.5,6.2,0],[tt,.28,3.22,-.1],[1.4,.5,1.0,-.6]]),u,{trail:12});if(u>tt&&u<tt+.25){const p=k.p(.28,3.2,-.1);burst(c,t,p[0],p[1],.7*(1-(u-tt)/.25))}});hud(c,t,1,1,ck,-1)}
 else if(t<6.15){// domínio + olhar
  const u=t-4.75;if(u<.85){const k=mk(.35+u*.7,2.1,-5.1,1500,930);side(c,k,t,{ex:.35});put(c,k,-1.7,1.5,K.pinola,{lean:-.4,turn:.8,arms:[[-1.8,-2.1],[1.5,2]],legs:[[-.5,-1.2],[.9,.2]],face:{mouth:'o',brow:-1,eye:1.25,open:1}});
    put(c,k,val(u,[0,-.4],[.85,.75]),0,K.gabi,run(t*11,1,{lean:.12,face:{mouth:'neutral',brow:.9,gy:.6}}));bal(c,k,pth([[0,.5,1.4,-.15],[.3,.75,.19,-.15],[.55,1.15,.19,-.15,.45],[.85,1.6,.19,-.15,.12]]),u,{trail:5});hud(c,t,1,1,ck,-1)}
  else{const v=(u-.85)/.55;fansBg(c,t*.4,.1);c.fillStyle='rgba(20,0,25,.5)';c.fillRect(0,0,W,H);cam(c,540,960,lp(1,1.12,v),0,()=>person(c,540,3230,6.2,K.gabi,{noShadow:1,turn:.25,face:{mouth:'neutral',brow:1.1,eye:lp(1,.72,sm(v)),gx:.9}}));speed(c,t,.3);bars(c,1);vig(c,.7)}}
 else{// chute em câmera lenta
  const r=t-6.15; // tempo local; desacelera no contato
  const u=r<.45?r*.8:r<1.75?.36+(r-.45)*.30:.75+(r-1.75)*1.0;const tc=.5,hit=.8;const slow=sm(seg(r,.3,.5))*(1-sm(seg(r,1.75,1.9)));
  const k=mk(val(u,[0,-.9],[tc,-.7],[hit,.2],[1.3,-.1],[3,-.2]),2.7,val(u,[0,-15],[tc,-12.6],[hit,-11.2],[1.2,-13],[3,-12.4]));const[sx,sy]=u>hit?shake(t,30*Math.exp(-(u-hit)*2.6)):[0,0];
  const b=pth([[0,-1.95,.19,-7.35],[tc-.02,-1.5,.19,-7.25],[hit,2.7,1.45,2.0,.35],[1.15,2.6,.19,1.4],[3,2.4,.19,1.2]]);
  cam(c,W/2+sx,H/2+sy,1+.06*slow,.02*slow,()=>{goalField(c,k,r*.7,{ex:u>hit?1:.3,riv:.2,smoke:u>hit});if(u>hit)bal(c,k,b,u);net(c,k,u,{x:2.7,y:1.4,t:hit});
   put(c,k,val(u,[0,-.3],[tc+.03,-.2],[hit,1.0],[1.1,1.4]),-.8,K.armani,u<tc+.04?ready(t):dive(seg(u,tc+.04,hit+.32),1));posts(c,k);
   put(c,k,val(u,[0,3.6],[.6,2.9]),-3.4,K.quarta,u>hit+.35?headHands(t,{face:{mouth:'sad',brow:-1}}):u<.4?guard(t,{turn:-.5}):{lean:-.35,turn:-.7,legs:[[-1.3,-1.1],[.5,.1]],arms:[[-1.8,-2.1],[1.7,2.1]],face:{mouth:'grit',brow:1}});
   const db=()=>bal(c,k,b,u,{trail:u>tc?26:0,dt:.009,spin:20});if(u<=hit&&u>tc+.03)db();
   if(u<hit+.4)put(c,k,val(u,[0,-1.6],[tc,-1.05],[hit,-.95]),-7.2,K.gabi,kickBack(u,tc,0,.75));else{const v=u-hit-.4;put(c,k,-.95+v*.35,-7.2,K.gabi,{...joy(t),turn:-.1,face:{mouth:'shout',open:1.2,brow:.2}})}
   if(u<=tc+.03)db();put(c,k,val(u,[0,-3.6],[.6,-3]),-8,K.pinola,u<hit?runBack(u*13):{back:1,ha:[[-37,-203,-1],[37,-203,-1]],armsFront:1})});
  if(slow>0){c.fillStyle=`rgba(40,10,70,${.14*slow})`;c.fillRect(0,0,W,H);vig(c,.7*slow);bars(c,slow)}
  if(slow<.5)hud(c,t,u>hit+.12?2:1,1,ck,u>hit+.12?u-hit-.12:-1,0);if(u>hit){burst(c,t,W/2,880,.9*cl(1-(u-hit)*1.2));gol(c,u,hit+.1,300);confetti(c,u-hit,150,undefined,{fall:1})}}}
function s7(c,t){
 if(t<1.95){const k=mk(t*1.5,2.1,val(t,[0,-5.4],[1.95,-4.7]),1500,930);cam(c,W/2,H/2,1,.02*S(t*4),()=>{side(c,k,t,{ex:1,riv:0});smoke(c,t,200,900,2);smoke(c,t,860,900,5);const g=t*1.5;
   const run2=(n,x0,x1,z,ph)=>{const u=sm(seg(t,0,1.15)),x=g+lp(x0,x1,u),d=x1<0?1:-1;put(c,k,x,z,K[n],u<.97?run(t*14+ph,d,{face:{mouth:'shout',brow:-.2,happy:ph&1}}):{...joy(t,ph),turn:d*.5})};
   run2('gerson',-5.5,-1.75,1.7,1);run2('everton',6,1.8,1.6,2);run2('arra',-4.4,-.95,.9,3);run2('bruno',5,1.0,.8,4);
   put(c,k,g,-.4,K.gabi,t<1?{...run(t*13,1),turn:.35,arms:[[-1.8+.2*S(t*14),-2.1],[1.8-.2*S(t*14),2.1]],face:{mouth:'shout',open:1.2,brow:.3}}:flexP(t,{lift:26*Math.abs(S(t*9)),face:{mouth:'shout',open:1.15,brow:.8}}));
   run2('diego',-7.5,-1.7,-.9,5)});confetti(c,t,110)}
 else if(t<2.85){const u=t-1.95;const k=mk(u*.25,2,-5.6,1500,930);cam(c,W/2,H/2,1.03,0,()=>{side(c,k,t,{ex:.02,riv:1,rex:0,fl:9});c.fillStyle='rgba(30,40,90,.34)';c.fillRect(-100,-100,W+200,H+200);
   put(c,k,-1.55,1.2,K.armani,{arms:[[-.6,.9],[.6,-.9]],lean:.12,ht:.25,face:{mouth:'sad',brow:-1,eye:.5,gy:1}});put(c,k,1.7,1.3,K.borre,{turn:-.3,armsFront:1,ha:[[-37,-203,-1],[37,-203,-1]],face:{mouth:'sad',brow:-1,tear:t}});
   put(c,k,.05,-.3,K.pinola,{legs:[[-.25,-1.57],[.25,1.57]],lean:.08+.03*S(t*3),ht:.16,arms:[[-.35,.05],[.35,-.05]],face:{mouth:'sad',brow:-1,eye:.55,gy:1,tear:t}})});vig(c,.6)}
 else{fansBg(c,t,1);smoke(c,t,150,1200,1);smoke(c,t,900,1200,4);smoke(c,t,540,1300,7);flag(c,20,280,330,200,t,0);flag(c,420,230,330,200,t,1);flag(c,760,300,330,200,t,2);jumpCrowd(c,t,1480,1.5,5);jumpCrowd(c,t,1720,1.9,4,1);jumpCrowd(c,t,2090,2.6,3,3);confetti(c,t,170)}
 hud(c,t,2,1,"FIM",-1);const z=t<1.9||t>2.85;if(z)text(c,t,['É A VIRADA!'],1610,205,{t0:t<1.9?.25:2.9,t1:t<1.9?1.9:3.85,col:'#ffcf3a'})}
function trophy(c,x,y,s,t){c.save();c.translate(x,y);c.scale(s,s);c.lineJoin='round';c.strokeStyle=INK; // taça original, sem réplica
 for(const q of[-1,1]){c.beginPath();c.moveTo(q*46,-150);c.bezierCurveTo(q*108,-160,q*98,-70,q*26,-66);c.strokeStyle=INK;c.lineWidth=23;c.stroke();c.strokeStyle='#e8b52e';c.lineWidth=12;c.stroke()}
 const m=c.createLinearGradient(-60,0,60,0);m.addColorStop(0,'#f8dc75');m.addColorStop(.35,'#fffbe0');m.addColorStop(.6,'#f3c23b');m.addColorStop(1,'#b97a14');
 const sh=(f,col)=>{c.beginPath();f();c.closePath();c.strokeStyle=INK;c.lineWidth=11;c.stroke();c.fillStyle=col;c.fill()};
 sh(()=>c.roundRect(-46,-12,92,34,5),'#5a2f1a');sh(()=>c.roundRect(-34,-26,68,16,4),m);sh(()=>{c.moveTo(-12,-62);c.lineTo(12,-62);c.lineTo(22,-26);c.lineTo(-22,-26)},m);
 sh(()=>{c.moveTo(-60,-178);c.lineTo(60,-178);c.bezierCurveTo(60,-100,34,-60,0,-58);c.bezierCurveTo(-34,-60,-60,-100,-60,-178)},m);ell(c,0,-178,60,13,'#c78d1f',5);
 c.fillStyle=RED;c.beginPath();for(let i=0;i<10;i++){const a=-1.571+i*.6283,r=i&1?10:23;c.lineTo(C(a)*r,-122+S(a)*r)}c.fill();
 for(let i=0;i<3;i++){const p=(t*1.1+i*.33)%1,r=26*S(p*3.14),px=[-50,48,5][i],py=[-150,-95,-190][i];c.fillStyle='#fff';c.beginPath();c.moveTo(px,py-r);c.quadraticCurveTo(px,py,px+r,py);c.quadraticCurveTo(px,py,px,py+r);c.quadraticCurveTo(px,py,px-r,py);c.quadraticCurveTo(px,py,px,py-r);c.fill()}
 c.restore()}
function s8(c,t){const z=lp(1.3,1,eo(t/1.8)),end=sm(seg(t,1.3,2));cam(c,W/2,lp(820,960,eo(t/1.8)),z,0,()=>{sky(c,t,420);lights(c,t);stands(c,t,330,1010,{ex:1,riv:0});for(let i=0;i<4;i++)flag(c,20+i*270,400+30*(i%2),200,125,t,i);smoke(c,t,130,980,1);smoke(c,t,950,980,4);
  c.fillStyle='#349443';c.fillRect(-200,1000,W+400,1200);c.fillStyle='#3fa34d';for(let i=0;i<4;i++)c.fillRect(-200,1060+i*200,W+400,95);
  for(let i=0;i<9;i++){c.save();c.translate(540,960);c.rotate(-1.57+(i-4)*.33+.1*S(t+i));const g=c.createLinearGradient(0,0,1100,0);g.addColorStop(0,'rgba(255,235,150,.26)');g.addColorStop(1,'rgba(255,235,150,0)');c.fillStyle=g;c.beginPath();c.moveTo(0,0);c.lineTo(1100,-60);c.lineTo(1100,60);c.fill();c.restore()}
  const row=(ns,y,s,o)=>ns.forEach((n,i)=>person(c,540+(i-(ns.length-1)/2)*o,y,s,K[n],joy(t,i*1.3+y,{turn:.18*Math.sign((ns.length-1)/2-i)})));
  row(['gerson','felipe','arao','everton'],1155,1.12,285);
  {const g=c.createRadialGradient(540,650,20,540,650,360);g.addColorStop(0,'rgba(255,236,150,.8)');g.addColorStop(1,'rgba(255,230,130,0)');c.fillStyle=g;c.fillRect(180,290,720,720)}
  // pódio
  c.fillStyle='#1b1730';c.strokeStyle=INK;c.lineWidth=8;c.beginPath();c.roundRect(60,1262,960,90,14);c.stroke();c.fill();c.fillStyle=RED;c.fillRect(64,1262,952,16);c.font='52px Anton';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#ffcf3a';c.fillText('CAMPEÃO DA AMÉRICA 2019',540,1318);
  const b=y=>14*Math.abs(S(t*6+y));
  person(c,165,1262,1.25,K.bruno,joy(t,1,{turn:.25}));person(c,915,1262,1.25,K.arra,joy(t,2.2,{turn:-.25}));
  const up=back(seg(t,.35,.9)),hy=lp(-150,-272,up);
  person(c,415,1264,1.36,K.gabi,{lift:b(0),turn:.15,arms:[[-1.62-.08*S(t*9),-2.8-.2*S(t*9)],[0,0]],ha:[null,[62,hy+12,-1]],fist:1,legs:[[-.2,-.1],[.2,.1]],face:{mouth:'shout',open:1.1,brow:.1}});
  person(c,665,1264,1.36,K.diego,{lift:b(0),turn:-.15,ha:[[-62,hy+12,-1],null],arms:[[0,0],[2.7+.15*S(t*8),2.95]],legs:[[-.2,-.1],[.2,.1]],face:{mouth:'shout',open:1,happy:1}});
  trophy(c,540,1264-lp(330,508,up)-b(0),1.12,t)});
 confetti(c,t+1,230);
 const g=c.createLinearGradient(0,1340,0,1520);g.addColorStop(0,'rgba(15,3,12,0)');g.addColorStop(1,`rgba(15,3,12,${.8*end})`);c.fillStyle=g;c.fillRect(0,1340,W,580);
 text(c,t,['38 ANOS DE ESPERA.','DOIS GOLS ETERNOS.'],1475,100,{t0:1.0,ld:.65});text(c,t,['FLAMENGO, BICAMPEÃO','DA AMÉRICA.'],1475+240,100,{t0:3.0,col:'#ffcf3a'});
 const f=seg(t,5.65,6.1);if(f>0){c.fillStyle=`rgba(0,0,0,${f})`;c.fillRect(0,0,W,H)}}
const SC=[s1,s2,s3,s4,s5,s6,s7,s8];
// cortes internos (tempo global) com transição
export const CUTS=[1.7,T[1],T[1]+2.75,T[2],T[2]+1.25,T[3],T[3]+1.45,T[3]+3.15,T[3]+4.35,T[4],T[5],T[5]+1.75,T[5]+3.35,T[5]+4.75,T[5]+5.6,T[5]+6.15,T[6],T[6]+1.95,T[6]+2.85,T[7]];
const WIPE=new Set([T[1],T[2],T[3],T[5],T[7]]);
const KO=[0,5.4,9.9,13.3,14.02,18.6,43],KN=[0,5.85,11.1,14.9,15.62,20.35,44.75];export const DUR=44.75;
const unwarp=t=>{let i=1;while(i<6&&t>KN[i])i++;return lp(KO[i-1],KO[i],(t-KN[i-1])/(KN[i]-KN[i-1]))};
export function frame(c,tn){const t=unwarp(tn);let i=7;while(i>0&&t<T[i])i--;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.fillStyle='#000';c.fillRect(0,0,W,H);
 let zp=1;for(const q of CUTS){const d=t-q;if(d>=0&&d<.22)zp=1+.10*(1-eo(d/.22))}
 cam(c,W/2,H/2,zp,0,()=>SC[i](c,t-T[i]));
 for(const q of CUTS){const d=t-q;if(WIPE.has(q)&&Math.abs(d)<.2){const x=lp(-2300,2300,(d+.2)/.4);[RED,'#17141a','#fff','#17141a',RED].forEach((col,j)=>{c.fillStyle=col;c.beginPath();const w=[520,420,60,420,520][j],o=[-960,-440,-20,40,460][j];c.moveTo(x+540+o+300,-10);c.lineTo(x+540+o+w+304,-10);c.lineTo(x+540+o+w-296,H+10);c.lineTo(x+540+o-300,H+10);c.fill()})}else if(d>=0&&d<.12&&!WIPE.has(q)){c.fillStyle=`rgba(255,255,255,${.42*(1-d/.12)})`;c.fillRect(0,0,W,H)}}
 if(t<.3){c.fillStyle=`rgba(0,0,0,${1-t/.3})`;c.fillRect(0,0,W,H)}}
