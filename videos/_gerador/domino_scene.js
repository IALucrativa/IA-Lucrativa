/* ================= CENA: DOMINOS x REI (animacao caprichada) ================= */
const ND = 6, DX0 = 10, DSP = 95, DW = 30, DH = 150, GY = 960, KX = 635;
const easeOutBack = p => { const c=1.70158; p=clamp(p,0,1); return 1+(c+1)*Math.pow(p-1,3)+c*Math.pow(p-1,2); };
const easeOutCubic = p => 1-Math.pow(1-clamp(p,0,1),3);
const easeIn = p => p*p;
const MAXANG = Math.asin((DSP - DW)/DH);
function domAngle(i, e){ const k = clamp(e*ND - i, 0, 1); const lim = i===ND-1 ? Math.asin(clamp((KX-50-(DX0+i*DSP+DW))/DH,0,1)) : MAXANG + 0.02; return easeIn(k) * Math.min(Math.PI/2, lim); }
function domino(i, ang, frame){
  const px = DX0 + i*DSP + DW, py = GY;
  ctx.save(); ctx.translate(px,py); ctx.rotate(ang);
  const pts=rectPts(-DW,-DH,DW,DH); sketch(pts,true,700+i,INK,4,'#ffffff');
  sketch([[-DW,-DH/2],[0,-DH/2]],false,720+i,INK,3);
  ctx.fillStyle=INK; for (const [dx,dy] of [[-DW/2,-DH*0.78],[-DW/2,-DH*0.25],[-DW*0.7,-DH*0.65],[-DW*0.3,-DH*0.9]]){ ctx.beginPath(); ctx.arc(dx,dy,3.5,0,7); ctx.fill(); }
  ctx.restore();
}
function crown(x, y, a){ ctx.save(); ctx.translate(x,y); ctx.rotate(a); sketch([[-30,14],[-34,-22],[-16,-4],[0,-28],[16,-4],[34,-22],[30,14]],true,780,'#a8770a',3,'rgba(255,210,63,0.95)');
  ctx.fillStyle='#d62839'; ctx.beginPath(); ctx.arc(0,2,5,0,7); ctx.fill(); ctx.restore(); }
function king(letter, worry, frame, fall=0, crownOff=null){
  const bx = KX, by = GY;
  ctx.save(); ctx.translate(bx+40, by); ctx.rotate(fall*1.35); ctx.translate(-(bx+40), -by);
  const cape=[[bx-50,by-30],[bx-40,by-150],[bx+40,by-150],[bx+50,by-30],[bx,by-12]]; sketch(cape,true,760,INK,4,'rgba(190,60,90,0.9)');
  hatch(cape,761,'rgba(255,255,255,0.18)',14);
  sketch(rectPts(bx-46,by-160,92,16),true,762,INK,3,'#ffffff');
  for (let k=0;k<4;k++){ ctx.fillStyle=INK; ctx.beginPath(); ctx.arc(bx-34+k*22,by-152,2.5,0,7); ctx.fill(); }
  if (letter) hand(letter, bx, by-80, 48, 'rgba(255,235,240,0.78)');      // letra (falsas em todo frame, certa no 0 ms)
  sketch([[bx-16,by-14],[bx-18,by]],false,763,INK,5); sketch([[bx+16,by-14],[bx+18,by]],false,764,INK,5);
  const hy = by-200;
  sketch(circlePts(bx,hy,40,40,20),true,765,INK,4,'#fff1e0');
  if (fall>0.5){ for (const s2 of [-1,1]){ const ex=bx-12+s2*14; sketch([[ex-7,hy-10],[ex+7,hy+4]],false,766+s2,INK,3); sketch([[ex+7,hy-10],[ex-7,hy+4]],false,768+s2,INK,3); } }
  else { const blink=(frame%43)<3 && worry<0.6;
    for (const s2 of [-1,1]){ const ex=bx-12+s2*14, ey=hy-4;
      if (blink){ sketch([[ex-7,ey],[ex+7,ey]],false,766+s2,INK,3); continue; }
      sketch(circlePts(ex,ey,8,9+worry*3,10),true,766+s2,INK,2.5,'#fff'); ctx.fillStyle=INK; ctx.beginPath(); ctx.arc(ex-4-worry*2, ey+1, 4, 0, 7); ctx.fill();
      if (worry>0.3) sketch([[ex-s2*10,ey-14-worry*3],[ex+s2*6,ey-18]],false,770+s2,INK,3); }
    if (worry>0.6) sketch(circlePts(bx-12,hy+20,5,7,8),true,772,INK,2.5,INK); else sketch([[bx-20,hy+18],[bx-12,hy+22],[bx-4,hy+18]],false,773,INK,3);
    sketch([[bx-26,hy+10],[bx-12,hy+6],[bx+2,hy+10]],false,774,'#5a3a22',4);
  }
  if (!crownOff){ const wob=Math.sin(frame*0.9)*0.08*(0.3+worry); crown(bx, hy-44, wob); }
  ctx.restore();
  if (crownOff) crown(crownOff.x, crownOff.y, crownOff.a);
  if (worry>0.45 && fall===0){ for (let k=0;k<2;k++){ const t=((frame*0.07+k*0.5)%1); ctx.fillStyle=`rgba(80,170,255,${0.85*(1-t)})`; ctx.beginPath(); ctx.ellipse(bx+50+t*20, hy-20+t*60, 6, 10, 0, 0, 7); ctx.fill(); } }
}
function ground(){ sketch([[30,GY],[690,GY]],false,690,INK,5); hatch([[30,GY],[690,GY],[690,GY+36],[30,GY+36]],691,'rgba(31,58,147,0.2)',14); }
function landPuffs(e, frame){
  for (let i=0;i<ND-1;i++){ const k = e*ND - i - 1; if (k<0 || k>0.6) continue; const t=k/0.6, x=DX0+(i+1)*DSP+DW+10;
    ctx.globalAlpha=1-t; sketch(circlePts(x+t*20, GY-8-t*14, 8+t*16, 6+t*10, 10),true,800+i,'rgba(120,120,130,0.7)',2,'rgba(230,230,235,0.8)'); }
  ctx.globalAlpha=1;
}
function ploft(round, tb, frame){
  ground();
  for (let i=0;i<ND;i++) domino(i, i===ND-1 ? Math.PI/2*Math.min(1, 0.45+tb*3) : MAXANG+0.02, frame);
  const fall = easeOutCubic(tb/0.35);
  const ct=tb, g=2400, cx=KX+60+260*ct, cy=GY-250-700*ct+0.5*g*ct*ct, floorY=GY-14;
  const cyy=Math.min(cy,floorY), ca = cy<floorY ? ct*14 : Math.PI;
  king('', 0, frame, fall, {x:cx, y:cyy, a:ca});
  for (let i=0;i<4;i++){ const a=frame*0.25+i*Math.PI/2; star(KX+140+Math.cos(a)*60, GY-110+Math.sin(a)*16, 10, 830+i, '#e0a800'); }
  for (let i=0;i<6;i++){ const k=easeOutCubic(tb/0.5); ctx.globalAlpha=Math.max(0,1-tb*1.6); sketch(circlePts(KX+40+(i-2.5)*36*(0.5+k), GY-14-k*30*(i%2), 14+22*k, 10+14*k, 12),true,840+i,'rgba(120,120,130,0.7)',2.5,'rgba(230,230,235,0.8)'); }
  ctx.globalAlpha=1;
  if (tb<0.5){ const k=easeOutBack(tb/0.18), f2=tb<0.3?1:1-(tb-0.3)/0.2; ctx.save(); ctx.translate(380,560); ctx.scale(0.3+0.8*k,0.3+0.8*k); ctx.rotate(-0.1); ctx.globalAlpha=f2;
    const p=[]; for(let i=0;i<24;i++){ const a=i/24*Math.PI*2, rr2=i%2?78:130; p.push([Math.cos(a)*rr2*1.35, Math.sin(a)*rr2*0.8]); } sketch(p,true,950,RED,4,'rgba(255,225,77,0.97)');
    hand(T.fx, 0, 4, 66, RED, 'center', 300); ctx.restore(); ctx.globalAlpha=1; }
}
function scene(ri, round, lf, e, broke, worry, frame){
  const tb = broke ? (lf-round.A)/FPS : 0;
  let sx=0, sy=0; if (broke && tb<0.3){ const Rr=rng(frame); const amp=18*(1-tb/0.3); sx=(Rr()-0.5)*amp*2; sy=(Rr()-0.5)*amp*2; }
  const focus = broke ? KX : 420 + e*(KX-420);
  const zoom = broke ? 1.12 : 1 + 0.12*easeOutCubic(e);
  ctx.save(); ctx.translate(360+sx, 800+sy); ctx.scale(zoom,zoom); ctx.translate(-(360 + (focus-360)*0.3), -800);
  if (!broke){ ground(); for (let i=0;i<ND;i++) domino(i, domAngle(i,e), frame); landPuffs(e, frame); king(letterAt(ri, lf, round.A, frame), worry, frame); }
  else ploft(round, tb, frame);
  ctx.restore();
}

