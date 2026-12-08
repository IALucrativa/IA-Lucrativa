/* ================= CENARIO (floresta de massinha) ================= */
function backdrop(f){
  const g=ctx.createLinearGradient(0,0,0,H); g.addColorStop(0,'#9fdcff'); g.addColorStop(0.7,'#dff4ff'); g.addColorStop(1,'#9fd6a8'); ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
  for (let k=0;k<3;k++){ const x=((k*260+twos(f)*0.5)%(W+240))-120, y=470+(k%2)*60; clayBall(x,y,38,'#ffffff',100+k,{sq:0.6,sh:10,prints:1}); clayBall(x+38,y+6,28,'#ffffff',110+k,{sq:0.6,sh:8,prints:0}); }
  // arvores
  for (const [x,s,id] of [[90,1,0],[640,1.1,1]]){ clay(rrp(x-22*s,640,44*s,380,20),'#8a5a32',120+id,{bb:[x-22*s,640,44*s,380],prints:2});
    clayBall(x,600,110*s,'#4caf50',125+id,{prints:3}); clayBall(x-60*s,650,70*s,'#5cbf5c',127+id,{prints:1}); clayBall(x+60*s,650,70*s,'#3f9f48',129+id,{prints:1}); }
  // colmeia pendurada
  ctx.strokeStyle='#6b4226'; ctx.lineWidth=5; ctx.beginPath(); ctx.moveTo(640,560); ctx.lineTo(640,610); ctx.stroke();
  for (let k=0;k<4;k++) clay(ell(640,630+k*22,46-k*6+(k===1?6:0),14),'#f0b83a',135+k,{bb:[594,616+k*22,92,28],prints:0,sh:4});
  clay(()=>{ ctx.beginPath(); ctx.moveTo(-20,1010); for (let x=-20;x<=W+20;x+=40) ctx.quadraticCurveTo(x+20,1000+((x/40)%2?10:-6),x+40,1010); ctx.lineTo(W+20,H); ctx.lineTo(-20,H); ctx.closePath(); }, '#4f9e5a', 141, {bb:[0,990,W,300], prints:6, sh:10, hl:false});
  for (let i=0;i<5;i++){ const x=60+i*150; clayBall(x,1030,9,['#ff7aa2','#ffd23f','#ffffff'][i%3],150+i,{sh:2,prints:0}); }
}
const BX = 300, BY = 900;          // centro da cabeca do urso
const NOSE = [BX+8, BY+24];
const BEE0 = [600, 640];
function beePos(f, e){ const R=rng(twos(f)*7+1), j=6+18*e; const x=BEE0[0]+(NOSE[0]+46-BEE0[0])*e + Math.sin(e*12)*30*(1-e), y=BEE0[1]+(NOSE[1]-26-BEE0[1])*e + Math.cos(e*9)*40*(1-e); return [x+(R()-0.5)*j, y+(R()-0.5)*j]; }
function bear(letter, worry, f, stung=0){
  // corpo e pote
  clayBall(BX,BY+150,120,'#b07a44',160,{sq:0.85,prints:3});
  clay(rrp(BX-80,BY+70,160,140,40),'#f0b83a',161,{bb:[BX-80,BY+70,160,140],prints:3});
  clay(rrp(BX-86,BY+64,172,30,15),'#d99a2a',162,{bb:[BX-86,BY+64,172,30],prints:1,sh:4});
  clay(ell(BX+40,BY+70,30,16),'#ffcf5a',163,{bb:[BX+10,BY+54,60,32],prints:0,sh:2});      // mel escorrendo
  if (letter) clayText(letter, BX, BY+150, 50, '#a86a10');                                 // letra (falsas em todo frame, certa no 0 ms)
  for (const s2 of [-1,1]) clayBall(BX+s2*96,BY+130,40,'#b07a44',164+(s2>0?1:0),{prints:1});     // bracos abracando o pote
  // cabeca
  for (const s2 of [-1,1]){ clayBall(BX+s2*78,BY-72,34,'#b07a44',170+(s2>0?1:0),{prints:1}); clayBall(BX+s2*78,BY-72,18,'#e8b888',172+(s2>0?1:0),{sh:0,prints:0}); }
  clayBall(BX,BY,104,'#c4874c',174,{prints:3});
  clay(ell(BX+6,BY+30,48,36),'#e8c49a',175,{bb:[BX-42,BY-6,96,72],prints:1,sh:2});
  // olhos (vesgos olhando a abelha)
  const look = [0.7, -0.3+worry*0.2];
  if (stung) { ctx.strokeStyle='#2a1a1a'; ctx.lineWidth=5; ctx.lineCap='round'; for (const s2 of [-1,1]){ const ex=BX+s2*36, ey=BY-26; ctx.beginPath(); ctx.moveTo(ex-10,ey-6); ctx.lineTo(ex+10,ey); ctx.lineTo(ex-10,ey+6); ctx.stroke(); } }
  else eyes(BX, BY-26, 13, worry, look, false, 0);
  // nariz (incha e fica vermelho quando picado)
  const nr = 16 + stung*22; clayBall(NOSE[0], NOSE[1], nr, stung? '#ff3b3b':'#3a2418', 176, {prints:0,sh:4,sq:0.8});
  if (!stung){ if (worry>0.6) clayBall(BX+8,BY+56,7,'#5a2a1a',177,{sh:0,prints:0,sq:1.3}); else { ctx.strokeStyle='#5a2a1a'; ctx.lineWidth=4; ctx.beginPath(); ctx.arc(BX+8,BY+48,10,0.2*Math.PI,0.8*Math.PI); ctx.stroke(); } }
  else { clayBall(BX+8,BY+62,10,'#5a2a1a',177,{sh:0,prints:0,sq:1.3}); }
  if (worry>0.5 && !stung){ const d=(twos(f)*2)%22; clayBall(BX-110, BY-70+d, 8, '#8fd3ff', 178, {sh:2,prints:0,sq:1.3}); }
}
function bee(x, y, f, happy=false){
  const flap=Math.sin(twos(f)*1.8);
  for (const s2 of [-1,1]){ ctx.save(); ctx.translate(x+s2*4,y-20); ctx.rotate(s2*(0.5+0.4*flap)); ctx.globalAlpha=0.75; clay(ell(s2*14,-8,18,11),'#e6f6ff',190+(s2>0?1:0),{bb:[s2*14-18,-19,36,22],prints:0,sh:2}); ctx.globalAlpha=1; ctx.restore(); }
  clay(ell(x,y,30,22),'#ffd23f',192,{bb:[x-30,y-22,60,44],prints:0,sh:6});
  ctx.fillStyle='#2a2222'; for (const dx of [-6,8]){ ctx.save(); ctx.beginPath(); ctx.ellipse(x,y,30,22,0,0,7); ctx.clip(); ctx.fillRect(x+dx-4,y-24,8,48); ctx.restore(); }
  clay(()=>{ ctx.beginPath(); ctx.moveTo(x+26,y-4); ctx.lineTo(x+42,y+2); ctx.lineTo(x+26,y+8); ctx.closePath(); },'#2a2222',193,{bb:[x+26,y-4,16,12],prints:0,sh:2});   // ferrao
  clayBall(x-26,y-6,13,'#2a2222',194,{prints:0,sh:3});
  ctx.fillStyle='#fff'; ctx.beginPath(); ctx.arc(x-30,y-9,4.5,0,7); ctx.fill(); ctx.fillStyle='#2a2222'; ctx.beginPath(); ctx.arc(x-31,y-9,2.2,0,7); ctx.fill();
  if (!happy){ ctx.fillStyle='#2a2222'; ctx.save(); ctx.translate(x-30,y-17); ctx.rotate(0.5); ctx.fillRect(-7,-1.5,14,3); ctx.restore(); }
  ctx.strokeStyle='rgba(40,40,60,0.4)'; ctx.lineWidth=3; for (let k=0;k<3;k++){ const a=twos(f)*0.3+k*2.1; ctx.beginPath(); ctx.arc(x,y,44+k*8,a,a+0.6); ctx.stroke(); }
}
function sting(round, tb, f){
  const k=Math.min(1,tb/0.12);
  bear('', 0, f, k);
  const bx=NOSE[0]+46+300*tb, by=NOSE[1]-26-380*tb+200*tb*tb; bee(bx, by, f, true);
  for (let i=0;i<4;i++){ const a=twos(f)*0.25+i*Math.PI/2; clayBall(BX+Math.cos(a)*110, BY-130+Math.sin(a)*20, 9, '#ffd23f', 200+i, {sh:2,prints:0}); }
  if (tb<0.5){ const kk=clamp(tb/0.16,0,1), s=0.4+0.7*(1+1.7*Math.pow(kk-1,3)+2.7*Math.pow(kk-1,2)), a=tb<0.3?1:1-(tb-0.3)/0.2;
    ctx.save(); ctx.globalAlpha=a; ctx.translate(480,780); ctx.scale(s*0.6,s*0.6); ctx.rotate(-0.08);
    clay(rrp(-130,-56,260,112,56),'#ff3b3b',220,{bb:[-130,-56,260,112],prints:2}); clayText(T.fx, 0, 4, 70, '#ffffff', 'center', 220); ctx.restore(); }
}

