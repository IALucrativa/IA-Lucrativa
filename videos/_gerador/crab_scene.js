/* ================= CENA: PE x CARANGUEJO ================= */
const FX = 250, FY = 990;                     // ponta dos dedos do pe
const CX0 = 820, CXC = FX + 150;              // caranguejo: inicio e contato (centro)
function foot(worry, f, jump=0){
  const y = FY - jump;
  // perna saindo da esquerda (toalha embaixo)
  paper([[-40,1030],[300,1030],[300,1090],[-40,1090]],'#ff7aa2',300,5,2);
  for (let k=0;k<6;k++) paper(rect(-30+k*56,1030,24,60),'#ffffff',301+k,1,1);
  paper([[-40,y-110],[150,y-100],[170,y-40],[-40,y-20]],'#f2b88a',310,6,1.5);
  // pe (calcanhar a esquerda, dedos a direita)
  paper([[120,y-110],[220,y-130],[FX,y-90],[FX+10,y-40],[FX-20,y],[130,y],[110,y-40]],'#f6c49a',311,7,1.5);
  for (let k=0;k<5;k++){ const ty=y-118+k*22, r=k===0?17:13-k; paper(circ(FX+4+(k===0?6:0), ty, r, r*0.85, 14),'#f6c49a',312+k,3,0.8); }
  // "zzz" do banhista dormindo
  if (!jump){ const t=(f%60)/60; for (let k=0;k<3;k++){ ctx.globalAlpha=Math.max(0,1-((t+k*0.33)%1)); label('z', 60+k*26+((t+k*0.33)%1)*20, y-170-k*26-((t+k*0.33)%1)*30, 30+k*8, '#2f5f8a'); } ctx.globalAlpha=1; }
}
function crab(x, worry, letter, f, snap, happy=false){
  const y = 1000, step = Math.floor(twos(f)/2)%2;
  // pernas (alternam a cada 2 frames = stop-motion)
  for (const s2 of [-1,1]) for (let k=0;k<3;k++){ const lx=x+s2*(40+k*14), up=(k+step)%2?8:0;
    paper([[lx,y-30],[lx+s2*36,y-14-up],[lx+s2*44,y+4-up],[lx+s2*40,y+6-up],[lx+s2*30,y-8-up],[lx-s2*4,y-20]],'#e0442f',400+k+(s2>0?3:0),3,1); }
  // garras: abrem/fecham mais rapido conforme chega
  for (const s2 of [-1,1]){ const cx=x+s2*82, cy=y-92, open=snap;
    paper([[x+s2*40,y-54],[cx,cy+20],[cx+s2*6,cy+30]],'#e0442f',410+(s2>0?1:0),3,1);
    paper([[cx-22,cy],[cx+22,cy],[cx+26,cy+22],[cx-26,cy+22]].map(([a,b])=>[a,b]),'#f05a3f',412+(s2>0?1:0),4,1.2);
    ctx.save(); ctx.translate(cx,cy); ctx.rotate(-s2*0.5*open-0.1*s2); paper([[-4,0],[s2*34,-10],[s2*38,-30],[0,-22]],'#f05a3f',414+(s2>0?1:0),3,1); ctx.restore();
    ctx.save(); ctx.translate(cx,cy); ctx.rotate(s2*0.2*open); paper([[-4,4],[s2*32,0],[s2*34,-12],[0,-8]],'#d93a26',416+(s2>0?1:0),3,1); ctx.restore(); }
  // casco
  paper(circ(x, y-48, 74, 50, 30),'#f05a3f',420,7,2);
  paper(circ(x-18, y-66, 26, 12, 14),'rgba(255,170,150,0.7)',421,0,1);
  if (letter) label(letter, x, y-36, 44, 'rgba(255,240,220,0.88)');             // letra (falsas em todo frame, certa no 0 ms)
  // olhos em hastes
  for (const s2 of [-1,1]){ const ex=x+s2*22, ey=y-124; ctx.fillStyle='#d93a26'; ctx.fillRect(ex-3,ey,6,30);
    paper(circ(ex,ey,14,15,14),'#ffffff',430+(s2>0?1:0),3,0.6);
    if (happy){ ctx.strokeStyle='#2a2222'; ctx.lineWidth=4; ctx.beginPath(); ctx.arc(ex,ey+3,7,Math.PI*1.1,Math.PI*1.9); ctx.stroke(); }
    else { ctx.fillStyle='#2a2222'; ctx.beginPath(); ctx.arc(ex-5, ey+1, 6.5, 0, 7); ctx.fill(); } }
  // sorriso travesso
  ctx.strokeStyle='#7a1a10'; ctx.lineWidth=4; ctx.beginPath(); ctx.arc(x, y-62+16, 18, 0.15*Math.PI, 0.85*Math.PI); ctx.stroke();
  if (worry>0.4){ ctx.fillStyle='#7a1a10'; for (const s2 of [-1,1]){ ctx.save(); ctx.translate(x+s2*22,y-150); ctx.rotate(s2*0.4); ctx.fillRect(-12,-3,24,6); ctx.restore(); } }
}
function pinch(round, tb, f){
  const jump = Math.max(0, 420*tb - 1100*tb*tb) ;
  foot(0, f, jump);
  crab(FX+60, 0, '', f, 0, true);
  // tremor no pe e marquinhas
  const R=rng(round.start*7+1);
  for (let i=0;i<6;i++){ const a=-Math.PI*(0.1+0.8*R()), d=60+R()*40+tb*80; ctx.globalAlpha=Math.max(0,1-tb*1.8); paper([[FX+Math.cos(a)*d, FY-60-jump+Math.sin(a)*d],[FX+Math.cos(a)*(d+30), FY-60-jump+Math.sin(a)*(d+30)],[FX+Math.cos(a+0.1)*(d+28), FY-60-jump+Math.sin(a+0.1)*(d+28)]],'#e0344a',450+i,2,0.6); }
  ctx.globalAlpha=1;
  for (let i=0;i<5;i++){ const k=clamp(tb/0.5,0,1); ctx.globalAlpha=Math.max(0,1-tb*1.5); paper(circ(FX+(i-2)*40, 1010-k*20, 14+20*k, 8+10*k, 12),'#f2d7a0',460+i,3,1); }
  ctx.globalAlpha=1;
  if (tb<0.5){ const kk=clamp(tb/0.16,0,1), s=0.4+0.7*(1+1.7*Math.pow(kk-1,3)+2.7*Math.pow(kk-1,2)), a=tb<0.3?1:1-(tb-0.3)/0.2;
    ctx.save(); ctx.globalAlpha=a; ctx.translate(360,600); ctx.scale(s,s); ctx.rotate(-0.08);
    const p=[]; for(let i=0;i<22;i++){ const an=i/22*Math.PI*2, r=i%2?80:128; p.push([Math.cos(an)*r*1.35, Math.sin(an)*r*0.8]); }
    paper(p,'#ffd23f',470,8,2); label(T.fx, 0, 4, 64, '#e0344a', 'center', 300); ctx.restore(); }
}

