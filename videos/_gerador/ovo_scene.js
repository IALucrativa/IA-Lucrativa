/* ================= CENARIO (fazendinha de massinha) ================= */
function backdrop(f){
  const g=ctx.createLinearGradient(0,0,0,H); g.addColorStop(0,'#8fd3ff'); g.addColorStop(0.65,'#d6f0ff'); g.addColorStop(1,'#9fd6a8'); ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
  for (let k=0;k<3;k++){ const x=((k*260+twos(f)*0.5)%(W+240))-120, y=470+(k%2)*80; clayBall(x,y,40,'#ffffff',100+k,{sq:0.6,sh:10,prints:1}); clayBall(x+40,y+6,30,'#ffffff',110+k,{sq:0.6,sh:8,prints:0}); }
  clayBall(610,520,50,'#ffd23f',120,{sh:14});
  // celeiro
  clay(rrp(470,700,200,220,10),'#d9473a',121,{bb:[470,700,200,220],prints:3}); clay(()=>{ ctx.beginPath(); ctx.moveTo(450,710); ctx.lineTo(570,620); ctx.lineTo(690,710); ctx.closePath(); },'#a8332a',122,{bb:[450,620,240,90],prints:1});
  clay(rrp(535,800,70,120,6),'#ffffff',123,{bb:[535,800,70,120],prints:0,sh:4});
  // cerquinha
  for (let i=0;i<8;i++) clay(rrp(20+i*58,880,18,110,8),'#e8c08a',130+i,{bb:[20+i*58,880,18,110],prints:0,sh:4});
  clay(rrp(10,910,460,16,8),'#d9a96a',140,{bb:[10,910,460,16],prints:0,sh:4});
  clay(()=>{ ctx.beginPath(); ctx.moveTo(-20,1010); for (let x=-20;x<=W+20;x+=40) ctx.quadraticCurveTo(x+20,1000+((x/40)%2?10:-6),x+40,1010); ctx.lineTo(W+20,H); ctx.lineTo(-20,H); ctx.closePath(); }, '#4f9e5a', 141, {bb:[0,990,W,300], prints:6, sh:10, hl:false});
}
const EX = 330, EY = 860;          // centro do ovo
function nest(front){
  const R=rng(front?7:3); 
  if (!front){ clay(ell(EX,EY+90,150,48),'#a8743a',150,{bb:[EX-150,EY+42,300,96],prints:2}); return; }
  for (let i=0;i<14;i++){ const a=Math.PI*(0.05+0.9*i/13); ctx.save(); ctx.translate(EX+Math.cos(a)*140, EY+96+Math.sin(a)*22); ctx.rotate(R()*1.2-0.6); clay(rrp(-34,-7,68,14,7), i%2?'#c48a4a':'#b07a3a', 160+i, {bb:[-34,-7,68,14],prints:0,sh:4}); ctx.restore(); }
}
function crackPath(e, id){ const n=Math.floor(2+7*e); const R=rng(id); const p=[[EX-70,EY-6]]; for (let k=1;k<=n;k++) p.push([EX-70+k*140/9, EY-6+(k%2?-14:12)+R()*4]); return p; }
function egg(e, letter, worry, f, rock){
  ctx.save(); ctx.translate(EX, EY+90); ctx.rotate(rock); ctx.translate(-EX, -(EY+90));
  clay(()=>{ ctx.beginPath(); ctx.ellipse(EX,EY,92,118,0,0,7); }, '#fff5e6', 170, {bb:[EX-92,EY-118,184,236], prints:3});
  ctx.fillStyle='rgba(200,150,90,0.35)'; const R=rng(9); for (let i=0;i<10;i++){ ctx.beginPath(); ctx.arc(EX-60+R()*120, EY-80+R()*160, 3+R()*4, 0, 7); ctx.fill(); }
  // rachadura crescendo
  if (e>0.08){ const p=crackPath(e, 21); ctx.strokeStyle='#5a3a1a'; ctx.lineWidth=5; ctx.lineJoin='round'; ctx.beginPath(); p.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y)); ctx.stroke();
    if (e>0.6){ ctx.beginPath(); ctx.moveTo(EX+10,EY-10); ctx.lineTo(EX+22,EY-40); ctx.lineTo(EX+14,EY-58); ctx.stroke(); } }
  if (letter) clayText(letter, EX, EY+58, 40, '#d99a4a');                           // letra (falsas em todo frame, certa no 0 ms)
  eyes(EX, EY-38, 11, worry, [Math.sin(rock*8)*0.6, worry*0.5], false, 0);
  if (worry>0.6) clayBall(EX, EY+14, 7, '#8a5a2a', 190, {sh:0,prints:0,sq:1.3}); else { ctx.strokeStyle='#8a5a2a'; ctx.lineWidth=4; ctx.beginPath(); ctx.arc(EX, EY+8, 10, 0.2*Math.PI, 0.8*Math.PI); ctx.stroke(); }
  ctx.restore();
  if (worry>0.5){ const d=(twos(f)*2)%22; clayBall(EX+110, EY-90+d, 7, '#8fd3ff', 240, {sh:2,prints:0,sq:1.3}); }
  // linhas de balanco
  if (e>0.4){ ctx.strokeStyle=`rgba(90,60,30,${0.5*e})`; ctx.lineWidth=4; ctx.lineCap='round'; for (const s2 of [-1,1]) for (let k=0;k<2;k++){ const x=EX+s2*(120+k*22); ctx.beginPath(); ctx.moveTo(x,EY-30-k*10); ctx.quadraticCurveTo(x+s2*8,EY,x,EY+30+k*10); ctx.stroke(); } }
}
function chick(y, s, f){
  ctx.save(); ctx.translate(EX, y); ctx.scale(s, s);
  for (const s2 of [-1,1]){ ctx.save(); ctx.translate(s2*58,10); ctx.rotate(s2*(0.5+0.4*Math.sin(twos(f)*0.8))); clay(ell(0,0,30,16),'#ffd23f',300+(s2>0?1:0),{bb:[-30,-16,60,32],prints:0,sh:4}); ctx.restore(); }
  clayBall(0,0,64,'#ffe14d',302,{prints:2});
  clay(()=>{ ctx.beginPath(); ctx.moveTo(-6,-60); ctx.quadraticCurveTo(-14,-86,0,-80); ctx.quadraticCurveTo(10,-92,8,-62); ctx.closePath(); },'#ffd23f',303,{bb:[-14,-92,24,32],prints:0,sh:2});
  for (const s2 of [-1,1]){ clayBall(s2*22,-10,9,'#2a1a1a',304+(s2>0?1:0),{sh:0,prints:0}); ctx.fillStyle='#fff'; ctx.beginPath(); ctx.arc(s2*22-3,-14,3,0,7); ctx.fill(); }
  clay(()=>{ ctx.beginPath(); ctx.moveTo(-12,6); ctx.lineTo(12,6); ctx.lineTo(0,22); ctx.closePath(); },'#ff9f43',306,{bb:[-12,6,24,16],prints:0,sh:2});
  ctx.fillStyle='rgba(255,120,150,0.5)'; ctx.beginPath(); ctx.ellipse(-36,10,10,6,0,0,7); ctx.ellipse(36,10,10,6,0,0,7); ctx.fill();
  ctx.restore();
}
function hatch(round, tb, f){
  nest(false);
  const pop = Math.min(1, tb/0.18), bounce = tb>0.18 ? Math.abs(Math.sin((tb-0.18)*10))*20*Math.max(0,1-(tb-0.18)*2) : 0;
  // metade de baixo da casca
  clay(()=>{ ctx.beginPath(); ctx.moveTo(EX-92,EY); for (let k=0;k<=8;k++) ctx.lineTo(EX-92+k*23, EY+(k%2?-16:6)); ctx.ellipse(EX,EY,92,118,0,0,Math.PI); ctx.closePath(); },'#fff5e6',310,{bb:[EX-92,EY-16,184,134],prints:2});
  chick(EY-40-70*pop-bounce, 0.6+0.5*pop, f);
  // metade de cima voando
  const t=tb, tx=EX-60-260*t, ty=EY-90-700*t+1500*t*t; ctx.save(); ctx.translate(tx,ty); ctx.rotate(-t*8);
  clay(()=>{ ctx.beginPath(); ctx.ellipse(0,0,92,118,0,Math.PI,0); for (let k=8;k>=0;k--) ctx.lineTo(-92+k*23, (k%2?-16:6)); ctx.closePath(); },'#fff5e6',311,{bb:[-92,-118,184,134],prints:1}); ctx.restore();
  nest(true);
  for (let i=0;i<8;i++){ const a=-Math.PI*(0.1+0.8*(i/7)), sp=260, x=EX+Math.cos(a)*sp*tb, y=EY-20+Math.sin(a)*sp*tb+900*tb*tb; if (y<1000) clayBall(x,y,7,'#fff5e6',320+i,{sh:2,prints:0}); }
  if (tb<0.5){ const kk=clamp(tb/0.16,0,1), s=0.4+0.7*(1+1.7*Math.pow(kk-1,3)+2.7*Math.pow(kk-1,2)), a=tb<0.3?1:1-(tb-0.3)/0.2;
    ctx.save(); ctx.globalAlpha=a; ctx.translate(480,640); ctx.scale(s*0.7,s*0.7); ctx.rotate(-0.08);
    clay(rrp(-140,-56,280,112,56),'#ffd23f',340,{bb:[-140,-56,280,112],prints:2}); clayText(T.fx, 0, 4, 64, '#ff7a1a', 'center', 240); ctx.restore(); }
}

