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
const PX = 360, PY0 = 790;     // centro do picole
function hand(){ clay(rrp(PX-60,PY0+150,120,110,46),'#f6c49a',160,{bb:[PX-60,PY0+150,120,110],prints:3});
  for (let k=0;k<4;k++) clayBall(PX-42+k*28,PY0+150,17,'#f6c49a',161+k,{sh:4,prints:1}); }
function stick(){ clay(rrp(PX-12,PY0+40,24,150,12),'#e8c08a',170,{bb:[PX-12,PY0+40,24,150],prints:1}); }
function popsicle(e, letter, worry, f, slide=0, tilt=0, fall=null){
  const y = fall? fall.y : PY0 + slide, x = fall? fall.x : PX, a = fall? fall.a : tilt;
  ctx.save(); ctx.translate(x,y); ctx.rotate(a);
  const w=120, h=180, sag=10*e;
  clay(()=>{ ctx.beginPath(); ctx.moveTo(-w/2,-h/2+40); ctx.arcTo(-w/2,-h/2,0,-h/2,60); ctx.arcTo(w/2,-h/2,w/2,-h/2+40,60); ctx.lineTo(w/2+sag,h/2-20);
    for (let k=0;k<=6;k++){ const xx=w/2+sag-(w+2*sag)*k/6; ctx.lineTo(xx, h/2 + (k%2?18*e:0)); } ctx.lineTo(-w/2-sag,h/2-20); ctx.closePath(); }, '#ff7aa2', 180, {bb:[-w/2,-h/2,w,h],prints:4});
  clay(rrp(-w/2+6,-h/2+6,w-12,46,30),'#ffb3c9',181,{bb:[-w/2+6,-h/2+6,w-12,46],prints:1,sh:2});        // cobertura
  if (letter) clayText(letter, 0, 54, 40, '#ffe1ec');                                                  // letra (falsas em todo frame, certa no 0 ms)
  eyes(0,-6,10,fall?0:worry,[0,worry*0.8],!!fall,0);
  if (!fall){ if (worry>0.6) clayBall(0,22,7,'#8a2a4a',190,{sh:0,prints:0,sq:1.3}); else { ctx.strokeStyle='#8a2a4a'; ctx.lineWidth=4; ctx.beginPath(); ctx.arc(0,18,10,0.2*Math.PI,0.8*Math.PI); ctx.stroke(); } }
  ctx.restore();
  // gotas pingando
  if (!fall){ const n=1+Math.floor(5*e); for (let k=0;k<n;k++){ const t=((f*0.025*(1+e)+k*0.23)%1), dx=-50+k*22; clayBall(x+dx, y+100+t*(PY0+260-y-100)*1.0, 7, '#ff7aa2', 200+k, {sh:3,prints:0,sq:1.3}); } }
  if (worry>0.5 && !fall){ const d=(twos(f)*2)%22; clayBall(x+80, y-60+d, 7, '#8fd3ff', 240, {sh:2,prints:0,sq:1.3}); }
}
function puddle(k){ clay(ell(PX+30,1010,60+110*k,12+10*k),'#ff7aa2',250,{bb:[PX-80,995,220,40],prints:2,sh:4}); }
function ploft(round, tb, f){
  puddle(clamp(tb/0.4,0,1)*0.6+0.2); hand(); stick();
  const t=Math.min(tb,0.25), fy=PY0+40+(1010-60-PY0-40)*(t/0.25)**2;
  if (tb<0.25) popsicle(1,'',0,f,0,0,{x:PX+40*t/0.25,y:fy,a:0.9*t/0.25});
  else { const k=clamp((tb-0.25)/0.15,0,1); ctx.save(); ctx.translate(PX+60,1000); ctx.scale(1+0.5*k,1-0.55*k); ctx.translate(-(PX+60),-1000); popsicle(1,'',0,f,0,0,{x:PX+60,y:960,a:1.5}); ctx.restore();
    const R=rng(round.start*3+7), ts=tb-0.25; for (let i=0;i<12;i++){ const a=-Math.PI*(0.1+0.8*R()), sp=200+R()*400, xx=PX+60+Math.cos(a)*sp*ts, yy=990+Math.sin(a)*sp*ts+1100*ts*ts; if (yy<1012) clayBall(xx,yy,6+R()*5,'#ff7aa2',260+i,{sh:2,prints:0}); } }
  if (tb>=0.25 && tb<0.75){ const tt=tb-0.25, kk=clamp(tt/0.16,0,1), s=0.4+0.7*(1+1.7*Math.pow(kk-1,3)+2.7*Math.pow(kk-1,2)), a=tt<0.3?1:1-(tt-0.3)/0.2;
    ctx.save(); ctx.globalAlpha=a; ctx.translate(360,700); ctx.scale(s*0.7,s*0.7); ctx.rotate(-0.06);
    clay(rrp(-180,-56,360,112,56),'#ff5a8a',280,{bb:[-180,-56,360,112],prints:2}); clayText(T.fx, 0, 4, 62, '#fff1f5', 'center', 320); ctx.restore(); }
}

