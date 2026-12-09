/* ================= CENARIO (sala de Natal de massinha) ================= */
function backdrop(f){
  const g=ctx.createLinearGradient(0,0,0,H); g.addColorStop(0,'#8a3434'); g.addColorStop(0.75,'#5e2230'); ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
  ctx.fillStyle='rgba(255,220,180,0.05)'; for (let x=0;x<W;x+=72) ctx.fillRect(x,0,30,H);
  ctx.fillStyle='rgba(255,230,190,0.18)'; for (let x=36;x<W;x+=72) for (let y=40;y<1000;y+=90){ ctx.beginPath(); ctx.arc(x+15,y+((x/72)%2)*45,4,0,7); ctx.fill(); }
  clay(()=>{ ctx.beginPath(); ctx.rect(-20,1004,W+40,H); }, '#a8673a', 130, {bb:[0,1000,W,300], prints:5, sh:10, hl:false});
  ctx.strokeStyle='rgba(60,25,10,0.35)'; ctx.lineWidth=3; for (let y=1040;y<H;y+=46){ ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(W,y); ctx.stroke(); }
  clay(rrp(-20,996,W+40,18,6),'#e8d8b8',131,{bb:[0,996,W,18],prints:0,sh:6});
}
function sun(f){ // janela com neve + varal de luzinhas
  clay(rrp(500,450,190,230,20),'#f3e3c3',140,{bb:[500,450,190,230],prints:2,sh:12});
  ctx.save(); ctx.beginPath(); ctx.rect(516,466,158,198); ctx.clip();
  const g=ctx.createLinearGradient(0,466,0,664); g.addColorStop(0,'#1b2f5e'); g.addColorStop(1,'#3d5a96'); ctx.fillStyle=g; ctx.fillRect(516,466,158,198);
  const R=rng(5); ctx.fillStyle='#ffffff'; for (let k=0;k<26;k++){ const x0=516+R()*158, y0=R()*198, sp=0.8+R()*1.4; const y=466+((y0+twos(f)*sp*2)%198), x=x0+Math.sin((y+k)*0.05)*6; ctx.beginPath(); ctx.arc(x,y,2+R()*2.5,0,7); ctx.fill(); }
  ctx.restore();
  clay(rrp(593,466,8,198,3),'#f3e3c3',141,{bb:[593,466,8,198],prints:0,sh:2}); clay(rrp(516,561,158,8,3),'#f3e3c3',142,{bb:[516,561,158,8],prints:0,sh:2});
  clay(rrp(510,650,170,22,11),'#ffffff',143,{bb:[510,650,170,22],prints:1,sh:6});
  // varal de luzinhas
  ctx.strokeStyle='#2a3a22'; ctx.lineWidth=3; ctx.beginPath(); for (let x=-10;x<=W+10;x+=10){ const y=418+Math.abs(Math.sin(x/240*Math.PI))*30; x>-10?ctx.lineTo(x,y):ctx.moveTo(x,y); } ctx.stroke();
  const LC=['#ff4a4a','#ffd23f','#4ab8ff','#5ae07a','#ff7ae0'];
  for (let i=0;i<13;i++){ const x=20+i*56, y=418+Math.abs(Math.sin(x/240*Math.PI))*30+10, c=LC[i%5], on=((i+Math.floor(twos(f)/6))%3)!==0;
    if (on){ const gg=ctx.createRadialGradient(x,y+6,2,x,y+6,34); gg.addColorStop(0,c+'99'); gg.addColorStop(1,c+'00'); ctx.fillStyle=gg; ctx.fillRect(x-34,y-28,68,68); }
    clay(rrp(x-5,y-8,10,8,2),'#556b44',150+i,{bb:[x-5,y-8,10,8],prints:0,sh:2,hl:false}); clayBall(x,y+7,9,on?c:shade(c,-0.45),160+i,{sq:1.35,prints:0,sh:4}); }
}
const GND = 1000, OC=['#d93636','#2f7fd9','#e0a21f','#8a3ad9','#2fa35a','#e0508a','#d93636'];
let ORN = 0;
function bpt(u,d){ return [150+310*u, 655+(28+72*d)*u*u]; }
function tree(f){
  const tiers=[[560,720,170],[650,860,215],[760,990,260]];
  tiers.forEach(([a,b,hw],i)=>clay(()=>{ ctx.beginPath(); ctx.moveTo(40,a); ctx.quadraticCurveTo(40+hw*0.5,b-30,40+hw,b); ctx.quadraticCurveTo(40,b+22,40-hw,b); ctx.closePath(); }, i%2?'#2a7038':'#2f7a3f', 170+i, {bb:[40-hw,a,hw*2,b-a],prints:4,sh:12}));
  const LC=['#ff4a4a','#ffd23f','#4ab8ff']; const P=[[150,700],[205,830],[130,800],[250,950],[175,915],[120,880]];
  P.forEach(([x,y],i)=>{ const on=((i+Math.floor(twos(f)/4))%2)===0; clayBall(x,y,i%2?10:13,on?LC[i%3]:shade(LC[i%3],-0.4),180+i,{prints:0,sh:5}); });
  clay(rrp(150,920,96,74,8),'#2f7fd9',190,{bb:[150,920,96,74],prints:2,sh:10}); clay(rrp(190,920,16,74,3),'#ffd23f',191,{bb:[190,920,16,74],prints:0,sh:0});
  clay(rrp(150,948,96,14,3),'#ffd23f',192,{bb:[150,948,96,14],prints:0,sh:0}); clayBall(186,914,12,'#ffd23f',193,{sq:0.7,prints:0,sh:3}); clayBall(210,914,12,'#ffd23f',194,{sq:0.7,prints:0,sh:3});
}
function branch(d){
  const pts=[]; for (let i=0;i<=20;i++) pts.push(bpt(i/20,d)); const wd=i=>18*(1-i/20)+5;
  clay(()=>{ ctx.beginPath(); pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y-wd(i)):ctx.moveTo(x,y-wd(i))); for (let i=20;i>=0;i--){ const [x,y]=pts[i]; ctx.lineTo(x,y+wd(i)*0.8); } ctx.closePath(); }, '#2f7a3f', 200, {bb:[150,620,320,140],prints:2,sh:10});
  ctx.strokeStyle='#1d5428'; ctx.lineWidth=3.5; ctx.lineCap='round';
  for (let i=1;i<20;i++){ const [x,y]=pts[i], w=wd(i)+7; for (const s2 of [-1,1]){ ctx.beginPath(); ctx.moveTo(x-4,y); ctx.lineTo(x+9,y+s2*w+3); ctx.stroke(); } }
}
function bauble(r,col,letter,worry,dead,look){
  clay(rrp(-13,-r-14,26,18,5),'#e8c34a',211,{bb:[-13,-r-14,26,18],prints:0,sh:3});
  clayBall(0,0,r,col,210,{prints:2});
  ctx.strokeStyle='rgba(255,255,255,0.35)'; ctx.lineWidth=4; ctx.beginPath(); ctx.ellipse(0,0,r*0.98,r*0.22,0,0.1,Math.PI-0.1); ctx.stroke();
  eyes(0,-r*0.38,7,dead?0:worry,look,dead,60);
  if (!dead){ if (worry>0.4) clayBall(0,-r*0.1,4+worry*2,'#3a1a1a',215,{sh:0,prints:0,wob:0.3,sq:1.3}); else { ctx.strokeStyle='#3a1a1a'; ctx.lineWidth=3.5; ctx.beginPath(); ctx.arc(0,-r*0.16,7,0.15*Math.PI,0.85*Math.PI); ctx.stroke(); } }
  if (letter) clayText(letter, 0, r*0.42, 36, '#fff3d6');                     // letra (falsas em todo frame, certa no 0 ms)
}
function orn(e, letter, worry, f){
  const col=OC[ORN], r=52, L=r+40, d=e+(worry>0.6?Math.sin(twos(f)*1.3)*0.04:0), u=0.42+0.55*e, [hx,hy]=bpt(u,d);
  const a=Math.sin(twos(f)*0.33)*(0.05+0.16*e);
  branch(d); tree(f);
  ctx.save(); ctx.translate(hx,hy); ctx.rotate(a);
  ctx.strokeStyle='#e8c34a'; ctx.lineWidth=3; ctx.beginPath(); ctx.arc(0,-2,7,Math.PI,0); ctx.moveTo(0,4); ctx.lineTo(0,L-r-14); ctx.stroke();
  ctx.translate(0,L); bauble(r,col,letter,worry,false,[0.3*Math.sin(f*0.1),0.2+worry*0.5]);
  ctx.restore();
  if (worry>0.5){ const dd=(twos(f)*2)%22; clayBall(hx+r+12, hy+L-30+dd, 6, '#8fd3ff', 216, {sh:2,prints:0,sq:1.3}); }
}
function ploft(round, tb, f){
  const col=OC[ORN], r=52, L=r+40, d=Math.exp(-tb*7)*Math.cos(tb*28), [hx,hy]=bpt(0.97,1);
  branch(d); tree(f);
  const t=Math.min(tb,0.25), x=hx+50*t/0.25, y0=hy+L, y=y0+((GND-r)-y0)*(t/0.25)**2;
  if (tb<0.25){ ctx.save(); ctx.translate(x,y); ctx.rotate(t*5); bauble(r,col,'',1,false,[0,-0.6]); ctx.restore(); return; }
  const ts=tb-0.25, R=rng(round.start*3+7);
  for (let i=0;i<16;i++){ const ang=-Math.PI*(0.05+0.9*R()), sp=180+R()*420, sx=x+Math.cos(ang)*sp*Math.min(ts,0.6), sy=Math.min(GND-6, GND-20+Math.sin(ang)*sp*ts+1300*ts*ts), s=6+R()*9, rot=R()*6+ts*8*(sy<GND-6?1:0);
    ctx.save(); ctx.translate(sx,sy); ctx.rotate(rot); clay(()=>{ ctx.beginPath(); ctx.moveTo(-s,s*0.6); ctx.lineTo(0,-s); ctx.lineTo(s,s*0.4); ctx.closePath(); }, i%5?col:'#e8c34a', 230+i, {bb:[-s,-s,2*s,2*s],prints:0,sh:3}); ctx.restore(); }
  const k=clamp(ts/0.12,0,1);
  ctx.save(); ctx.translate(x-38-28*k,GND-14); ctx.rotate(-0.6); clay(()=>{ ctx.beginPath(); ctx.ellipse(0,0,r*0.7,r*0.55,0,0,Math.PI); ctx.closePath(); }, col, 250, {bb:[-r*0.7,0,r*1.4,r*0.55],prints:1,sh:6}); ctx.restore();
  ctx.save(); ctx.translate(x+30+24*k,GND-r*0.42); ctx.rotate(0.25); clay(()=>{ ctx.beginPath(); ctx.ellipse(0,0,r*0.75,r*0.62,0,Math.PI,0); ctx.closePath(); }, col, 251, {bb:[-r*0.75,-r*0.62,r*1.5,r*0.62],prints:1,sh:6});
  eyes(0,-r*0.28,6,0,[0,0],true,60); ctx.restore();
  const cy=Math.min(GND-10, GND-60+Math.abs(Math.sin(ts*9))*-60*Math.exp(-ts*3)+60);
  clay(rrp(x-80,cy-9,26,18,5),'#e8c34a',252,{bb:[x-80,cy-9,26,18],prints:0,sh:3});
  if (tb<0.75){ const tt=ts, kk=clamp(tt/0.16,0,1), s=0.4+0.7*(1+1.7*Math.pow(kk-1,3)+2.7*Math.pow(kk-1,2)), al=tt<0.3?1:1-(tt-0.3)/0.2;
    ctx.save(); ctx.globalAlpha=al; ctx.translate(360,700); ctx.scale(s*0.6,s*0.6); ctx.rotate(-0.06);
    clay(rrp(-180,-56,360,112,56),'#ffd23f',360,{bb:[-180,-56,360,112],prints:2}); clayText(T.fx, 0, 4, 62, '#d93636', 'center', 320); ctx.restore(); }
}

