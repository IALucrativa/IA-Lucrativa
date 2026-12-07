/* ================= CENARIO (lagoa de massinha) ================= */
function backdrop(f){
  const g=ctx.createLinearGradient(0,0,0,H); g.addColorStop(0,'#9fdcff'); g.addColorStop(0.55,'#d4f2ff'); g.addColorStop(0.56,'#4fb3d9'); g.addColorStop(1,'#2f8cc7'); ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
  for (let k=0;k<3;k++){ const x=((k*260+twos(f)*0.5)%(W+240))-120, y=470+(k%2)*60; clayBall(x,y,38,'#ffffff',100+k,{sq:0.6,sh:10,prints:1}); clayBall(x+38,y+6,28,'#ffffff',110+k,{sq:0.6,sh:8,prints:0}); }
  // juncos ao fundo
  for (let i=0;i<6;i++){ const x=40+i*130+(i%2)*30; clay(rrp(x,560,14,170,7),'#3f8f4a',120+i,{bb:[x,560,14,170],prints:0,sh:4}); clay(rrp(x-6,540,26,60,13),'#8a5a32',130+i,{bb:[x-6,540,26,60],prints:1,sh:4}); }
  // ondinhas
  ctx.strokeStyle='rgba(255,255,255,0.35)'; ctx.lineWidth=4; for (let k=0;k<6;k++){ const y=780+k*80, ph=twos(f)*0.06+k; ctx.beginPath(); for (let x=0;x<=W;x+=20) ctx.lineTo(x, y+Math.sin(x/40+ph)*5); ctx.stroke(); }
  // vitorias-regias de fundo
  clay(ell(600,900,90,24),'#5cb85c',140,{bb:[510,876,180,48],prints:2,sh:6}); clay(ell(140,1140,80,20),'#5cb85c',141,{bb:[60,1120,160,40],prints:1,sh:6});
  clayBall(620,880,16,'#ff9fbd',142,{sq:0.8,sh:4,prints:0});
}
const FRX = 230, FRY = 930;        // centro do sapo
const FLY = [560, 640];            // posicao base da mosca
function flyPos(f, e){ const R=rng(twos(f)*7+1); return [FLY[0]+(R()-0.5)*(10+16*e), FLY[1]+(R()-0.5)*(10+16*e)]; }
function pad(){ clay(ell(FRX,FRY+96,170,40),'#4caf50',150,{bb:[FRX-170,FRY+56,340,80],prints:3}); ctx.fillStyle='#3a8f3e'; ctx.beginPath(); ctx.moveTo(FRX,FRY+96); ctx.lineTo(FRX+170,FRY+86); ctx.lineTo(FRX+168,FRY+106); ctx.closePath(); ctx.fill(); }
function frog(letter, e, f, happy=false, cheek=0){
  // patas
  for (const s2 of [-1,1]) clay(ell(FRX+s2*96,FRY+70,46,22),'#5bbf4a',160+(s2>0?1:0),{bb:[FRX+s2*96-46,FRY+48,92,44],prints:1,sh:6});
  clayBall(FRX,FRY,110,'#6ccf55',162,{sq:0.82,prints:4});
  clay(ell(FRX,FRY+34,70,48),'#e6f5b0',163,{bb:[FRX-70,FRY-14,140,96],prints:2,sh:2});
  if (letter) clayText(letter, FRX, FRY+40, 46, '#7fa83a');                        // letra (falsas em todo frame, certa no 0 ms)
  // olhos no topo (olham pra mosca)
  for (const s2 of [-1,1]){ const ex=FRX+s2*52, ey=FRY-82; clayBall(ex,ey,34,'#6ccf55',170+(s2>0?1:0),{prints:1});
    if (happy){ ctx.strokeStyle='#1f3a1a'; ctx.lineWidth=5; ctx.beginPath(); ctx.arc(ex,ey+4,12,Math.PI*1.1,Math.PI*1.9); ctx.stroke(); }
    else { clayBall(ex+4,ey-2,20,'#ffffff',172+(s2>0?1:0),{sh:2,prints:0,wob:0.4}); clayBall(ex+10,ey-6,9,'#1f1a1a',174+(s2>0?1:0),{sh:0,prints:0,wob:0.3}); } }
  // boca
  ctx.strokeStyle='#2f6a24'; ctx.lineWidth=5; ctx.lineCap='round'; ctx.beginPath(); ctx.arc(FRX+8, FRY-36, 60, 0.15*Math.PI, 0.85*Math.PI); ctx.stroke();
  ctx.fillStyle='rgba(255,120,150,0.45)'; for (const s2 of [-1,1]){ ctx.beginPath(); ctx.ellipse(FRX+s2*84, FRY-10, 16+cheek*18, 10+cheek*14, 0, 0, 7); ctx.fill(); }
  if (cheek>0) for (const s2 of [-1,1]) clayBall(FRX+s2*84, FRY-10, 10+cheek*22, '#7fdc68', 176+(s2>0?1:0), {prints:0,sh:4});
}
const MOUTH = [FRX+60, FRY-30];
function tongue(tx, ty){
  ctx.strokeStyle='#ff5f8f'; ctx.lineWidth=20; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(MOUTH[0],MOUTH[1]); ctx.quadraticCurveTo((MOUTH[0]+tx)/2, Math.min(MOUTH[1],ty)-60, tx, ty); ctx.stroke();
  ctx.strokeStyle='rgba(255,255,255,0.35)'; ctx.lineWidth=5; ctx.beginPath(); ctx.moveTo(MOUTH[0],MOUTH[1]-5); ctx.quadraticCurveTo((MOUTH[0]+tx)/2, Math.min(MOUTH[1],ty)-65, tx, ty-5); ctx.stroke();
  clayBall(tx,ty,18,'#ff5f8f',180,{prints:0,sh:4});
}
function fly(x, y, worry, f){
  const flap=Math.sin(twos(f)*1.6);
  for (const s2 of [-1,1]){ ctx.save(); ctx.translate(x+s2*8,y-16); ctx.rotate(s2*(0.6+0.4*flap)); ctx.globalAlpha=0.75; clay(ell(s2*16,-6,20,11),'#e6f6ff',190+(s2>0?1:0),{bb:[s2*16-20,-17,40,22],prints:0,sh:2}); ctx.globalAlpha=1; ctx.restore(); }
  clayBall(x,y,22,'#3a3f4c',192,{prints:1,sh:6});
  for (const s2 of [-1,1]){ clayBall(x+s2*10,y-6,9,'#d9473a',193+(s2>0?1:0),{sh:0,prints:0,wob:0.3}); ctx.fillStyle='#fff'; ctx.beginPath(); ctx.arc(x+s2*10-3*worry,y-8,3,0,7); ctx.fill(); }
  if (worry>0.5){ const d=(twos(f)*2)%16; clayBall(x+30, y-24+d, 5, '#8fd3ff', 196, {sh:0,prints:0,sq:1.3}); }
  // linhas de zumbido
  ctx.strokeStyle='rgba(40,40,60,0.4)'; ctx.lineWidth=3; for (let k=0;k<3;k++){ const a=twos(f)*0.3+k*2.1; ctx.beginPath(); ctx.arc(x,y,40+k*8,a,a+0.6); ctx.stroke(); }
}
function nhac(round, tb, f){
  pad();
  const pull = Math.min(1, tb/0.12), [fx,fy]=[FLY[0],FLY[1]];
  const tx = fx + (MOUTH[0]-fx)*pull, ty = fy + (MOUTH[1]-fy)*pull;
  frog('', 1, f, tb>0.12, tb>0.12 ? Math.min(1,(tb-0.12)/0.1)*(1-Math.max(0,tb-0.4)) : 0);
  if (pull<1){ tongue(tx,ty); fly(tx,ty,1,f); }
  // coracoes/estrelinhas de satisfacao
  if (tb>0.15) for (let i=0;i<3;i++){ const t=((tb-0.15)*1.2+i*0.3)%1; ctx.globalAlpha=Math.max(0,1-t); clayBall(FRX-60+i*60, FRY-160-t*120, 10, '#ff7aa2', 200+i, {sh:2,prints:0}); ctx.globalAlpha=1; }
  if (tb<0.5){ const kk=clamp(tb/0.16,0,1), s=0.4+0.7*(1+1.7*Math.pow(kk-1,3)+2.7*Math.pow(kk-1,2)), a=tb<0.3?1:1-(tb-0.3)/0.2;
    ctx.save(); ctx.globalAlpha=a; ctx.translate(500,560); ctx.scale(s*0.7,s*0.7); ctx.rotate(-0.08);
    clay(rrp(-150,-56,300,112,56),'#6ccf55',220,{bb:[-150,-56,300,112],prints:2}); clayText(T.fx, 0, 4, 64, '#ffffff', 'center', 260); ctx.restore(); }
}

