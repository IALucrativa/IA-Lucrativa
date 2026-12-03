/* ================= CENA: VENTO x GUARDA-SOL ================= */
const UX = 300, SAND = 1010, POLE = 300;      // base, nivel da areia, comprimento da haste
function windLines(e, f){
  const n = Math.floor(3 + 10*e), R=rng(Math.floor(twos(f)/2)*13+3);
  for (let i=0;i<n;i++){ const y=560+R()*440, len=60+R()*160*(0.4+e), x=W+60-((twos(f)*(14+30*e)+R()*900)%(W+300));
    ctx.globalAlpha=0.55+0.35*e; paper([[x,y],[x+len,y-4],[x+len,y+6],[x,y+8]],'#ffffff',500+i,2,1.2); }
  ctx.globalAlpha=1;
  // graos de areia voando
  const m=Math.floor(6+20*e); for (let i=0;i<m;i++){ const y=980+R()*70, x=W-((twos(f)*(10+40*e)+R()*800)%(W+100)); ctx.fillStyle='rgba(200,160,90,0.8)'; ctx.beginPath(); ctx.arc(x, y-((x/40)%20), 2+R()*2, 0, 7); ctx.fill(); }
}
function umbrella(e, letter, worry, f, flying=null){
  const lift = 60*(1-e)*0 + 0, buried = 60*(1-e);           // quanto da haste ainda esta enterrada
  const gust = Math.sin(twos(f)*(0.35+0.9*e))*0.06*e;
  const tilt = flying ? flying.a : -(0.06 + 0.42*e) + gust;  // inclina pra esquerda (vento vem da direita)
  const bx = flying ? flying.x : UX, by = flying ? flying.y : SAND + buried;
  ctx.save(); ctx.translate(bx, by); ctx.rotate(tilt);
  // haste
  paper(rect(-5,-POLE,10,POLE),'#e8e2d6',600,4,0.6);
  // copa (gomos alternados)
  const cy=-POLE, R2=170, bulge = 1 + 0.15*e + (flying?0.2:0);
  const cols=['#ff5a5f','#ffffff','#ff5a5f','#ffffff','#ff5a5f','#ffffff'];
  for (let k=0;k<6;k++){ const a0=Math.PI+k*Math.PI/6, a1=a0+Math.PI/6;
    const p=[[0,cy-16]]; for (let t=0;t<=6;t++){ const a=a0+(a1-a0)*t/6; p.push([Math.cos(a)*R2, cy+Math.sin(a)*R2*0.55*bulge+10]); }
    paper(p, cols[k], 610+k, 6, 1.2); }
  // franjinha ondulando
  for (let k=0;k<12;k++){ const x=-R2+k*R2*2/12+14, w=Math.sin(twos(f)*0.6+k)*6*(0.3+e); paper(circ(x+w,cy+14,13,9,10), k%2?'#ff5a5f':'#ffffff',620+k,2,0.6); }
  paper(circ(0,cy-20,9,9,10),'#e8e2d6',640,3,0.5);
  if (letter) label(letter, -88, cy-30, 44, 'rgba(160,20,30,0.75)');          // letra (falsas em todo frame, certa no 0 ms)
  // rostinho no gomo branco central
  const fy=cy-44;
  if (flying){ ctx.strokeStyle='#2a2222'; ctx.lineWidth=4; for (const s2 of [-1,1]){ ctx.beginPath(); ctx.arc(14+s2*20,fy,8,Math.PI*1.1,Math.PI*1.9); ctx.stroke(); } label('!!', 74, fy-30, 34, '#e0344a'); }
  else {
    for (const s2 of [-1,1]){ const ex=14+s2*20; paper(circ(ex,fy,11,12+worry*3,12),'#ffffff',650+(s2>0?1:0),2,0.5); ctx.fillStyle='#2a2222'; ctx.beginPath(); ctx.arc(ex+4+worry*3, fy+2, 5, 0, 7); ctx.fill(); }
    if (worry>0.6) paper(circ(14,fy+26,6,8,8),'#5a0a0a',655,1,0.4); else { ctx.strokeStyle='#5a0a0a'; ctx.lineWidth=3.5; ctx.beginPath(); ctx.arc(14,fy+18,9,0.2*Math.PI,0.8*Math.PI); ctx.stroke(); }
  }
  ctx.restore();
  // buraco na areia / montinho
  if (!flying){ paper(circ(UX, SAND+6, 34+10*e, 10, 14),'#e8c88a',660,3,1); }
  if (!flying && worry>0.5){ const d=(twos(f)*2)%22; paper(circ(UX+60, SAND-POLE+20+d, 6,10,10),'#7cc4e8',661,2,0.5); }
}
function blownAway(round, tb, f){
  windLines(1, f);
  paper(circ(UX, SAND+6, 44, 10, 14),'#d9b070',662,2,1);       // buraco vazio
  const t=tb, x=UX-520*t, y=SAND-180-760*t+700*t*t, a=-0.6-t*7;
  umbrella(1, '', 0, f, {x, y, a});
  const R=rng(round.start*3+1);
  for (let i=0;i<10;i++){ const sp=200+R()*400, ang=-Math.PI*(0.55+0.3*R()), xx=UX+Math.cos(ang)*sp*tb, yy=SAND+Math.sin(ang)*sp*tb+900*tb*tb; if (yy<1060) paper(circ(xx,yy,5,4,6),'#e8c88a',670+i,1,0.4); }
  if (tb<0.5){ const kk=clamp(tb/0.16,0,1), s=0.4+0.7*(1+1.7*Math.pow(kk-1,3)+2.7*Math.pow(kk-1,2)), a=tb<0.3?1:1-(tb-0.3)/0.2;
    ctx.save(); ctx.globalAlpha=a; ctx.translate(430,700); ctx.scale(s*0.8,s*0.8); ctx.rotate(-0.08);
    const p=[]; for(let i=0;i<22;i++){ const an=i/22*Math.PI*2, r=i%2?80:128; p.push([Math.cos(an)*r*1.35, Math.sin(an)*r*0.8]); }
    paper(p,'#ffd23f',680,8,2); label(T.fx, 0, 4, 64, '#e0344a', 'center', 300); ctx.restore(); }
}

