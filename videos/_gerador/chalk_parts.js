/* ================= LOUSA DE GIZ (sobrescreve o estilo caderno) ================= */
function sketch(pts, closed, id, col=INK, lw=4, fill=null){
  if (fill){ wpath(pts, true, id, 1.2); ctx.fillStyle=fill; ctx.globalAlpha=0.55; ctx.fill(); ctx.globalAlpha=1; hatch(pts, id+300, fill, 9); }
  ctx.lineJoin='round'; ctx.lineCap='round'; ctx.strokeStyle=col;
  // giz: varias passadas finas e tracejadas com falhas
  for (let k=0;k<3;k++){ ctx.globalAlpha=0.55-k*0.12; ctx.lineWidth=lw*(1-k*0.25); ctx.setLineDash([8+k*3, 2+k*2]); ctx.lineDashOffset=k*5; wpath(pts, closed, id+k*211, 1.6+k*0.8); ctx.stroke(); }
  ctx.setLineDash([]); ctx.globalAlpha=1;
}
function hatch(pts, id, col, gap=14){ ctx.save(); wpath(pts, true, id, 1); ctx.clip(); ctx.strokeStyle=col; ctx.lineWidth=2.4; ctx.globalAlpha=0.55; ctx.setLineDash([6,3]); const R=boil(id+900);
  for (let x=-400; x<1200; x+=gap){ ctx.beginPath(); ctx.moveTo(x+R()*3,0); ctx.lineTo(x+700+R()*3,1280); ctx.stroke(); } ctx.restore(); }
function hand(s,x,y,size,col=INK,align='center',maxW=0){ ctx.font=`${size}px Hand`; if (maxW){ const w=ctx.measureText(s).width; if (w>maxW){ size*=maxW/w; ctx.font=`${size}px Hand`; } }
  ctx.textAlign=align; ctx.textBaseline='middle'; ctx.fillStyle=col; ctx.globalAlpha=0.92; ctx.fillText(s,x,y);
  ctx.globalAlpha=0.35; ctx.fillText(s,x+1.2,y+0.8); ctx.globalAlpha=1;
  // falhas do giz
  ctx.save(); ctx.globalCompositeOperation='destination-out'; ctx.restore(); }
const BOARD_NOISE = (()=>{ const c=document.createElement('canvas'); c.width=256; c.height=256; const g=c.getContext('2d'); const id=g.createImageData(256,256); const R=rng(11);
  for (let i=0;i<id.data.length;i+=4){ const v=R(); id.data[i]=id.data[i+1]=id.data[i+2]=255; id.data[i+3]=v<0.5?Math.floor(v*18):0; } g.putImageData(id,0,0); return ctx.createPattern(c,'repeat'); })();
function paper(){
  ctx.fillStyle='#24453a'; ctx.fillRect(0,0,W,H);
  ctx.fillStyle=BOARD_NOISE; ctx.fillRect(0,0,W,H);
  // manchas de apagador
  const R=rng(5); for (let i=0;i<9;i++){ const x=R()*W, y=R()*H, w=120+R()*200; const g=ctx.createRadialGradient(x,y,10,x,y,w); g.addColorStop(0,'rgba(255,255,255,0.07)'); g.addColorStop(1,'rgba(255,255,255,0)'); ctx.fillStyle=g; ctx.fillRect(x-w,y-w,w*2,w*2); }
  // moldura de madeira e canaleta de giz
  ctx.fillStyle='#7a4f2a'; ctx.fillRect(0,0,W,14); ctx.fillRect(0,0,14,H); ctx.fillRect(W-14,0,14,H);
  ctx.fillStyle='#5e3a1e'; ctx.fillRect(0,H-40,W,40); ctx.fillStyle='#8a5c32'; ctx.fillRect(0,H-40,W,6);
  ctx.fillStyle='#f3f0e6'; ctx.fillRect(500,H-52,60,12); ctx.fillStyle='#ff8fa3'; ctx.fillRect(570,H-50,44,10); ctx.fillStyle='#ffe27a'; ctx.fillRect(140,H-50,38,10);
  ctx.fillStyle='#2a2a2a'; ctx.fillRect(40,H-60,110,20); ctx.fillStyle='#c9b48a'; ctx.fillRect(40,H-46,110,8);
  // rabiscos de fundo de aula
  ctx.globalAlpha=0.22; hand('2 + 2 = 4', 110, 470, 30, INK); hand('a² + b² = c²', 600, 1000, 28, INK); ctx.globalAlpha=1;
}
function header(){
  hand(T.t1, 360, 82, 58, INK, 'center', 640); hand(T.t2, 360, 140, 58, YEL, 'center', 640);
  scribbleLine(120,174,600,11,RED,5);
  hand(T.sub, 360, 212, 32, RED);
}
function postit(idx, ms, p, count, broke){
  ctx.save(); ctx.translate(360,330);
  const pts=rectPts(-220,-80,440,154); sketch(pts,true,21,broke?RED:INK,3);
  hand(`${T.item} ${idx+1}/7`, -200, -52, 26, INK, 'left'); hand(`${T.count} ${broke?'---':count+'%'}`, 200, -52, 26, INK, 'right');
  let label, col;
  if (broke){ label=T.st[5]; col=RED; } else if (ms>1000){ label=T.st[0]; col='#9ff0b0'; } else if (ms>500){ label=T.st[1]; col='#9fd8ff'; } else if (ms>200){ label=T.st[2]; col='#ffc07a'; } else { label=T.st[3]; col=RED; }
  hand(label, -200, -2, 50, col, 'left', 240);
  hand((ms>0?'-':ms<0?'+':'')+Math.abs(Math.round(ms))+' ms', 200, -2, 42, broke?RED:YEL, 'right');
  scribbleLine(-190,46,190,31,'rgba(243,240,230,0.6)',3);
  const lim=0.82, x0=-190, x1=190, pp=clamp(p,0,1.2), mx=x0+(x1-x0)*lim*Math.min(pp,1)+(pp>1?(x1-x0)*(1-lim)*(pp-1)/0.2:0);
  sketch([[x0+(x1-x0)*lim,36],[x0+(x1-x0)*lim,56]],false,32,RED,3);
  sketch([[mx,28],[mx,64]],false,33,YEL,6);
  hand('limite', x0+(x1-x0)*lim-4, 64, 18, RED, 'right');
  ctx.restore();
}
function progress(ri, broke){
  for (let i=0;i<7;i++){ const x=360+(i-3)*56, y=1150, done=i<ri||(i===ri&&broke), cur=i===ri&&!broke;
    sketch(circlePts(x,y,18,18,16),true,60+i, cur?YEL:INK, cur?4:3);
    if (done){ sketch([[x-10,y],[x-2,y+9],[x+12,y-10]],false,70+i,'#9ff0b0',4); } }
  hand(BRAND, 360, 1205, 26, 'rgba(243,240,230,0.6)');
}
function outro(f){
  const k=clamp(f/6,0,1); ctx.fillStyle=`rgba(36,69,58,${0.95*k})`; ctx.fillRect(0,0,W,H); if (k<1) return;
  ctx.fillStyle=BOARD_NOISE; ctx.fillRect(0,0,W,H);
  hand(T.q, 360, 420, 68, INK, 'center', 640); scribbleLine(110,462,610,201,RED,5);
  for (let i=0;i<7;i++){ const x=360+(i-3)*84, d=clamp((f-6-i*2)/5,0,1); if (d<=0) continue;
    sketch(rectPts(x-34,540,68,86),true,210+i,INK,4); hand('?', x, 586, 56, YEL); }
  const b=clamp((f-20)/6,0,1); ctx.globalAlpha=b;
  sketch([[360,650],[352,700],[364,740]],false,230,INK,4); sketch([[344,722],[364,744],[380,720]],false,231,INK,4);
  sketch(rectPts(130,770,460,90),true,232,YEL,4); hand(T.cta, 360, 816, 50, YEL);
  hand(T.follow, 360, 920, 34, INK);
  ctx.globalAlpha=1;
}
function renderCover(){
  FRAME = 0; ctx.setTransform(S,0,0,S,0,0);
  paper();
  ctx.save(); ctx.translate(360,110); ctx.rotate(-0.05); sketch(rectPts(-160,-30,320,60),true,301,RED,4); hand('NÍVEL IMPOSSÍVEL', 0, 2, 38, RED); ctx.restore();
  hand('SÓ 1 FRAME', 360, 210, 96, INK); scribbleLine(150,262,570,302,YEL,6);
  hand('REVELA A PALAVRA', 360, 310, 56, YEL);
  coverScene();
  ctx.save(); ctx.translate(570,450); ctx.rotate(0.06); sketch(rectPts(-110,-50,220,100),true,303,YEL,3); hand('7 letras', 0, -14, 34, YEL); hand('escondidas!', 0, 22, 34, YEL); ctx.restore();
  sketch(rectPts(120,1110,480,80),true,304,INK,4); hand('VOCÊ CONSEGUE PAUSAR?', 360, 1152, 44, YEL, 'center', 440);
  return cv.toDataURL('image/png');
}
