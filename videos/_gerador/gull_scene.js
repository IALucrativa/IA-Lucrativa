/* ================= CENA: GAIVOTA x BATATA FRITA ================= */
const PX = 300, PB = 1010;                     // pacote: centro e base
const G0 = [760, 430], GC = [PX+30, PB-205];   // gaivota: inicio e contato (bico no topo das batatas)
function gullPos(e){ const t=e; const x=G0[0]+(GC[0]-G0[0])*t; const y=G0[1]+(GC[1]-G0[1])*t - Math.sin(t*Math.PI)*90; return [x,y]; }
function towel(){ paper([[60,1000],[560,980],[580,1080],[70,1100]],'#2f8cc7',300,5,2); for (let k=0;k<5;k++) paper([[80+k*100,996-k*4],[120+k*100,994-k*4],[140+k*100,1092-k*4],[100+k*100,1094-k*4]],'#ffffff',301+k,1,1); }
function fries(letter, worry, f, stolen=0){
  // batatas saindo do pacote (somem quando roubadas)
  const nF = Math.round(7*(1-stolen));
  for (let k=0;k<nF;k++){ const dx=-48+k*16, h=60+((k*37)%30), ang=(k-3)*0.06; ctx.save(); ctx.translate(PX+dx, PB-120); ctx.rotate(ang);
    paper(rect(-7,-h,14,h+10),'#ffd23f',320+k,3,0.8); ctx.restore(); }
  // pacote vermelho
  paper([[PX-70,PB-130],[PX+70,PB-130],[PX+54,PB],[PX-54,PB]],'#e0342f',330,8,1.6);
  paper([[PX-62,PB-124],[PX+62,PB-124],[PX+60,PB-110],[PX-60,PB-110]],'#ffffff',331,2,0.8);
  if (letter) label(letter, PX, PB-28, 36, 'rgba(255,230,210,0.9)');           // letra (falsas em todo frame, certa no 0 ms)
  // rosto
  for (const s2 of [-1,1]){ const ex=PX+s2*24, ey=PB-80; paper(circ(ex,ey,13,14+worry*4,12),'#ffffff',340+(s2>0?1:0),3,0.6);
    ctx.fillStyle='#2a2222'; ctx.beginPath(); ctx.arc(ex+5+worry*3, ey-2-worry*5, 6, 0, 7); ctx.fill(); }
  if (worry>0.3){ ctx.fillStyle='#7a1010'; for (const s2 of [-1,1]){ ctx.save(); ctx.translate(PX+s2*24,PB-104-worry*4); ctx.rotate(s2*-0.35); ctx.fillRect(-12,-3,24,6); ctx.restore(); } }
  if (stolen>0.5 || worry>0.6) paper(circ(PX,PB-52,7,10,10),'#5a0a0a',345,2,0.5); else { ctx.strokeStyle='#5a0a0a'; ctx.lineWidth=4; ctx.beginPath(); ctx.arc(PX,PB-60,11,0.2*Math.PI,0.8*Math.PI); ctx.stroke(); }
  if (worry>0.5){ const d=(twos(f)*2)%22; paper(circ(PX+86,PB-110+d,6,10,10),'#7cc4e8',346,2,0.5); }
}
function gull(x, y, f, flapSpeed, carry=false, dir=-1){
  const flap = Math.sin(twos(f)*flapSpeed)*0.9;
  ctx.save(); ctx.translate(x,y); ctx.scale(-dir,1);           // dir=-1: olhando pra esquerda
  // asa de tras
  ctx.save(); ctx.translate(-6,-10); ctx.rotate(-0.4+flap*0.6); paper([[0,0],[70,-50],[110,-40],[40,6]],'#d9dde6',400,4,1.2); ctx.restore();
  // corpo
  paper(circ(0,0,58,28,24),'#ffffff',401,6,1.5);
  paper([[44,-6],[70,0],[44,8]],'#e6eaf0',402,2,0.8);           // rabo
  // asa da frente
  ctx.save(); ctx.translate(4,-6); ctx.rotate(-0.2-flap*0.7); paper([[0,0],[80,-62],[120,-46],[60,10]],'#c9ced9',403,5,1.2); paper([[90,-55],[120,-46],[104,-30]],'#3a3f4c',404,1,0.6); ctx.restore();
  // cabeca + bico
  paper(circ(-54,-18,24,22,18),'#ffffff',405,4,1);
  paper([[-74,-16],[-104,-10],[-74,-6]],'#ffb020',406,3,0.8);
  if (carry){ for (let k=0;k<3;k++){ ctx.save(); ctx.translate(-96,-10); ctx.rotate(-0.4+k*0.35); paper(rect(-5,0,10,48),'#ffd23f',407+k,2,0.6); ctx.restore(); } }
  // olho malandro
  paper(circ(-60,-24,7,7,10),'#ffffff',410,1,0.3); ctx.fillStyle='#2a2222'; ctx.beginPath(); ctx.arc(-62,-24,3.5,0,7); ctx.fill();
  ctx.fillStyle='#6b6f7c'; ctx.save(); ctx.translate(-60,-34); ctx.rotate(0.35); ctx.fillRect(-10,-2,20,4); ctx.restore();
  ctx.restore();
}
function shadow(x, e){ ctx.fillStyle=`rgba(80,60,30,${0.12+0.18*e})`; ctx.beginPath(); ctx.ellipse(x, 1060, 50+40*e, 10+4*e, 0, 0, 7); ctx.fill(); }
function steal(round, tb, f){
  towel(); fries('', 1, f, 1);
  const k=Math.min(1,tb/0.6), x=GC[0]+380*k, y=GC[1]-420*k+Math.sin(tb*20)*6;
  gull(x, y, f, 1.6, true, 1);
  const R=rng(round.start*5+3), g=2200;
  for (let i=0;i<5;i++){ const a=-Math.PI*(0.2+0.6*R()), sp=200+R()*400, fx2=PX+Math.cos(a)*sp*tb, fy=PB-150+Math.sin(a)*sp*tb+0.5*g*tb*tb;
    if (fy<1060){ ctx.save(); ctx.translate(fx2,fy); ctx.rotate(tb*10+i); paper(rect(-5,-24,10,48),'#ffd23f',420+i,2,0.6); ctx.restore(); } }
  for (let i=0;i<4;i++){ const t2=(tb*1.3+i*0.25)%1; ctx.globalAlpha=Math.max(0,1-t2); paper(circ(x+40+t2*40, y+30+t2*60+i*6, 8, 4, 8),'#ffffff',430+i,1,0.6); }
  ctx.globalAlpha=1;
  if (tb<0.5){ const kk=clamp(tb/0.16,0,1), s=0.4+0.7*(1+1.7*Math.pow(kk-1,3)+2.7*Math.pow(kk-1,2)), a=tb<0.3?1:1-(tb-0.3)/0.2;
    ctx.save(); ctx.globalAlpha=a; ctx.translate(300,640); ctx.scale(s*0.8,s*0.8); ctx.rotate(-0.08);
    const p=[]; for(let i=0;i<22;i++){ const an=i/22*Math.PI*2, r=i%2?80:128; p.push([Math.cos(an)*r*1.35, Math.sin(an)*r*0.8]); }
    paper(p,'#ffd23f',440,8,2); label(T.fx, 0, 4, 60, '#e0344a', 'center', 300); ctx.restore(); }
}

