/* ================= CENARIO (dia de sol de massinha) ================= */
function backdrop(f){
  const g=ctx.createLinearGradient(0,0,0,H); g.addColorStop(0,'#7cc8ff'); g.addColorStop(0.65,'#bfe6ff'); g.addColorStop(1,'#9fd6a8'); ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
  for (let k=0;k<3;k++){ const x=((k*260+twos(f)*0.5)%(W+240))-120, y=470+(k%2)*80; clayBall(x,y,40,'#ffffff',100+k,{sq:0.6,sh:10,prints:1}); clayBall(x+40,y+6,30,'#ffffff',110+k,{sq:0.6,sh:8,prints:0}); }
  clay(()=>{ ctx.beginPath(); ctx.moveTo(-20,1010); for (let x=-20;x<=W+20;x+=40) ctx.quadraticCurveTo(x+20,1000+((x/40)%2?10:-6),x+40,1010); ctx.lineTo(W+20,H); ctx.lineTo(-20,H); ctx.closePath(); }, '#4f9e5a', 130, {bb:[0,990,W,300], prints:6, sh:10, hl:false});
}
function sun(f, heat){
  const sx=590, sy=470, sp=twos(f)*0.02;
  for (let i=0;i<10;i++){ const a=i/10*Math.PI*2+sp; ctx.save(); ctx.translate(sx+Math.cos(a)*92, sy+Math.sin(a)*92); ctx.rotate(a); clay(rrp(-14,-8,28,16,8),'#ffb020',140+i,{bb:[-14,-8,28,16],prints:0,sh:4}); ctx.restore(); }
  clayBall(sx,sy,62+heat*6,'#ffd23f',150,{sh:16});
  eyes(sx,sy-8,7,0,[-0.6,0.4],false,40); ctx.strokeStyle='#a86a00'; ctx.lineWidth=4; ctx.beginPath(); ctx.arc(sx,sy+12,14,0.15*Math.PI,0.85*Math.PI); ctx.stroke();
  // ondas de calor
  ctx.strokeStyle=`rgba(255,170,60,${0.2+0.35*heat})`; ctx.lineWidth=4; for (let k=-1;k<=1;k++){ ctx.beginPath(); for (let y=0;y<110;y+=6){ const x=360+k*90+Math.sin(y*0.09+f*0.3+k)*9; y?ctx.lineTo(x,640-y):ctx.moveTo(x,640-y); } ctx.stroke(); }
}

const SX = 340, GND = 1000;
function puddle(k){ clay(ell(SX,GND+4,70+150*k,12+12*k),'#cfefff',250,{bb:[SX-220,GND-10,440,40],prints:1,sh:3}); }
function hat(x,y,a){ ctx.save(); ctx.translate(x,y); ctx.rotate(a); clay(rrp(-46,-8,92,16,8),'#2a2a33',300,{bb:[-46,-8,92,16],prints:0,sh:4}); clay(rrp(-30,-62,60,58,10),'#2a2a33',301,{bb:[-30,-62,60,58],prints:1,sh:4}); clay(rrp(-30,-20,60,12,4),'#d93636',302,{bb:[-30,-20,60,12],prints:0,sh:0}); ctx.restore(); }
function headPiece(x,y,r,a,worry,f,dead){
  ctx.save(); ctx.translate(x,y); ctx.rotate(a);
  clayBall(0,0,r,'#f4fbff',310,{prints:2});
  eyes(0,-10,8,dead?0:worry,[0.4,worry*0.6],dead,0);
  ctx.save(); ctx.rotate(0.15+worry*0.6); clay(()=>{ ctx.beginPath(); ctx.moveTo(4,4); ctx.lineTo(48-worry*10,12+worry*14); ctx.lineTo(4,16); ctx.closePath(); },'#ff8a1f',311,{bb:[4,4,44,14],prints:0,sh:3}); ctx.restore();
  if (!dead) for (let k=0;k<5;k++){ const a2=0.25*Math.PI+k*0.12*Math.PI; clayBall(Math.cos(a2)*r*0.5-4, Math.sin(a2)*r*0.42+(worry>0.6?8:0), 3.5, '#2a2a33', 312+k, {sh:0,prints:0,wob:0.3}); }
  hat(-4,-r+6,-0.1-worry*0.25);
  ctx.restore();
}
function snowman(e, letter, worry, f){
  const sqB=1-0.28*e, rB=92*(1-0.08*e), yB=GND-rB*sqB;
  clayBall(SX,yB,rB,'#f4fbff',320,{sq:sqB,prints:3});
  const rM=68*(1-0.1*e), yM=yB-rB*sqB-rM*0.8;
  clayBall(SX,yM,rM,'#f4fbff',321,{sq:0.95-0.1*e,prints:2});
  for (const s2 of [-1,1]){ ctx.strokeStyle='#6b4226'; ctx.lineWidth=7; ctx.lineCap='round'; const ang=s2*(0.3+0.5*e); ctx.beginPath(); ctx.moveTo(SX+s2*rM*0.9,yM-6); ctx.lineTo(SX+s2*(rM+70),yM-30+60*e); ctx.stroke(); }
  for (let k=0;k<2;k++) clayBall(SX, yM-26+k*52, 6, '#2a2a33', 322+k, {sh:0,prints:0});
  if (letter) clayText(letter, SX, yM+2, 40, '#7fb8d9');                        // letra (falsas em todo frame, certa no 0 ms)
  // cachecol
  clay(rrp(SX-56,yM-rM*0.95,112,22,11),'#d93636',324,{bb:[SX-56,yM-rM*0.95,112,22],prints:0,sh:3});
  const rH=54*(1-0.1*e), off=60*e*e, yH=yM-rM*0.9-rH*0.85+18*e;
  headPiece(SX+off, yH, rH, 0.55*e*e, worry, f, false);
  // gotas
  const n=1+Math.floor(6*e); for (let k=0;k<n;k++){ const t=((f*0.025*(1+e)+k*0.19)%1), dx=-80+k*26; clayBall(SX+dx, yB+20+t*(GND-yB-20), 6, '#bfe6ff', 330+k, {sh:2,prints:0,sq:1.3}); }
  if (worry>0.5){ const d=(twos(f)*2)%22; clayBall(SX+off+70, yH-30+d, 7, '#8fd3ff', 340, {sh:2,prints:0,sq:1.3}); }
}
function ploft(round, tb, f){
  puddle(0.45+0.3*clamp(tb/0.6,0,1));
  const e=1, sqB=0.66, rB=84, yB=GND-rB*sqB; clayBall(SX,yB,rB,'#f4fbff',320,{sq:sqB,prints:3});
  const rM=61, yM=yB-rB*sqB-rM*0.8; clayBall(SX,yM,rM,'#f4fbff',321,{sq:0.85,prints:2});
  for (let k=0;k<2;k++) clayBall(SX, yM-26+k*52, 6, '#2a2a33', 322+k, {sh:0,prints:0});
  clay(rrp(SX-56,yM-rM*0.95,112,22,11),'#d93636',324,{bb:[SX-56,yM-rM*0.95,112,22],prints:0,sh:3});
  const t=Math.min(tb,0.25), x0=SX+60, y0=yM-rM*0.9-48+18, hx=x0+120*t/0.25, hy=y0+((GND-40)-y0)*(t/0.25)**2;
  if (tb<0.25) headPiece(hx,hy,49,0.55+t*8,1,f,false);
  else { const k=clamp((tb-0.25)/0.15,0,1); ctx.save(); ctx.translate(hx,GND-10); ctx.scale(1+0.4*k,1-0.4*k); ctx.translate(-hx,-(GND-10)); headPiece(hx,GND-46,49,2.6,0,f,true); ctx.restore();
    const R=rng(round.start*3+7), ts=tb-0.25; for (let i=0;i<12;i++){ const a=-Math.PI*(0.1+0.8*R()), sp=200+R()*400, xx=hx+Math.cos(a)*sp*ts, yy=GND-20+Math.sin(a)*sp*ts+1100*ts*ts; if (yy<GND+6) clayBall(xx,yy,6+R()*5,'#f4fbff',350+i,{sh:2,prints:0}); } }
  if (tb>=0.25 && tb<0.75){ const tt=tb-0.25, kk=clamp(tt/0.16,0,1), s=0.4+0.7*(1+1.7*Math.pow(kk-1,3)+2.7*Math.pow(kk-1,2)), a=tt<0.3?1:1-(tt-0.3)/0.2;
    ctx.save(); ctx.globalAlpha=a; ctx.translate(360,690); ctx.scale(s*0.6,s*0.6); ctx.rotate(-0.06);
    clay(rrp(-180,-56,360,112,56),'#5ab4e8',360,{bb:[-180,-56,360,112],prints:2}); clayText(T.fx, 0, 4, 62, '#ffffff', 'center', 320); ctx.restore(); }
}

