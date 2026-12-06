/* ================= CENA: BOLICHE (giz) ================= */
const LANE_TOP = 520, LANE_BOT = 1100, PINY = 640, BALL_Y0 = 1030, BALL_YC = PINY+40;
const easeOutBack = p => { const c=1.70158; p=clamp(p,0,1); return 1+(c+1)*Math.pow(p-1,3)+c*Math.pow(p-1,2); };
const easeOutCubic = p => 1-Math.pow(1-clamp(p,0,1),3);
function laneX(y, side){ const k=(y-LANE_TOP)/(LANE_BOT-LANE_TOP); return 360 + side*(90 + 210*k); }
function persp(y){ return 0.45 + 0.55*(y-LANE_TOP)/(LANE_BOT-LANE_TOP); }
function lane(){
  sketch([[laneX(LANE_TOP,-1),LANE_TOP],[laneX(LANE_BOT,-1),LANE_BOT]],false,500,INK,4);
  sketch([[laneX(LANE_TOP,1),LANE_TOP],[laneX(LANE_BOT,1),LANE_BOT]],false,501,INK,4);
  for (let k=0;k<5;k++){ const y=LANE_TOP+60+k*110; sketch([[laneX(y,-1)+20,y],[laneX(y,1)-20,y]],false,502+k,'rgba(243,240,230,0.18)',2); }
  for (let k=-2;k<=2;k++){ const y=920; star(360+k*44, y, 8, 510+k+2, 'rgba(255,226,122,0.6)'); }
}
const PINS=(()=>{ const a=[]; const rows=[[0],[-1,1],[-2,0,2],[-3,-1,1,3]]; rows.forEach((r,ri)=>r.forEach(c=>a.push({c, row:ri}))); return a; })();   // row 0 = frente
function pinPos(p){ const y = PINY - p.row*34, s=persp(y)*1.05; return { x: 360 + p.c*30*s*1.25, y, s }; }
function pin(x, y, s, a, front, worry, frame, id){
  ctx.save(); ctx.translate(x,y); ctx.rotate(a); ctx.scale(s,s);
  const body=[[-12,0],[-20,-34],[-14,-60],[-9,-78],[-13,-98],[-8,-114],[0,-118],[8,-114],[13,-98],[9,-78],[14,-60],[20,-34],[12,0]];
  sketch(body,true,600+id,INK,3,'rgba(243,240,230,0.85)');
  sketch([[-10,-80],[10,-80]],false,640+id,RED,4); sketch([[-11,-74],[11,-74]],false,660+id,RED,3);
  if (front){ for (const s2 of [-1,1]){ const ex=s2*7, ey=-96; sketch(circlePts(ex,ey,5,6+worry*2,8),true,680+s2,INK,2); ctx.fillStyle=INK; ctx.beginPath(); ctx.arc(ex, ey+2+worry*2, 2.4, 0, 7); ctx.fill(); }
    if (worry>0.5) sketch(circlePts(0,-84,3,4,6),true,684,INK,2); }
  ctx.restore();
}
function ball(x, y, s, rot, letter, frame){
  const r = 62*s;
  sketch(circlePts(x,y,r,r,30),true,700,INK,4,'rgba(110,170,255,0.75)');
  for (let k=0;k<3;k++){ const a=rot+k*0.5, hx=x+Math.cos(a)*r*0.45, hy=y-r*0.25+Math.sin(a)*r*0.25; if (Math.sin(a)>-0.3) sketch(circlePts(hx,hy,r*0.11,r*0.11,10),true,710+k,INK,2,'rgba(20,30,40,0.9)'); }
  if (letter) hand(letter, x, y+r*0.2, 54*s+6, 'rgba(255,236,150,0.95)');      // letra (falsas em todo frame, certa no 0 ms)
  // linhas de movimento
  for (let k=0;k<3;k++) sketch([[x-r-14-k*8, y+20+k*16],[x-r-50-k*12, y+30+k*18]],false,720+k,'rgba(243,240,230,0.4)',2.5);
}
function scene(ri, round, lf, e, broke, worry, frame){
  const tb = broke ? (lf-round.A)/FPS : 0;
  let sx=0, sy=0; if (broke && tb<0.28){ const Rr=rng(frame); const amp=16*(1-tb/0.28); sx=(Rr()-0.5)*amp*2; sy=(Rr()-0.5)*amp*2; }
  ctx.save(); ctx.translate(sx,sy);
  lane();
  if (!broke){
    const y = BALL_Y0 + (BALL_YC-BALL_Y0)*e, s = persp(y), x = 360 + Math.sin(e*Math.PI)*60*(1-e*0.5);
    const wob = worry*0.08;
    PINS.slice().sort((a,b)=>b.row-a.row).forEach((p,i)=>{ const q=pinPos(p); pin(q.x, q.y, q.s, Math.sin(frame*0.9+i)*wob, p.row===0, worry, frame, i); });
    ball(x, y, s, frame*0.35*(0.5+e), letterAt(ri, lf, round.A, frame), frame);
    if (worry>0.45){ const q=pinPos(PINS[0]); for (let k=0;k<2;k++){ const t=((frame*0.07+k*0.5)%1); ctx.fillStyle=`rgba(159,216,255,${0.85*(1-t)})`; ctx.beginPath(); ctx.ellipse(q.x+(k?28:-28), q.y-120+t*50, 4, 7, 0, 0, 7); ctx.fill(); } }
  } else {
    const R=rng(round.start*41+3), g=2600;
    PINS.forEach((p,i)=>{ const q=pinPos(p), dir=(p.c===0?(i%2?1:-1):Math.sign(p.c)), vx=dir*(250+R()*450), vy=-(350+R()*500);
      const x=q.x+vx*tb, y=q.y+vy*tb+0.5*g*tb*tb, a=dir*(4+R()*8)*tb; if (y<1150) pin(x, y, q.s, a, i===0, 0, frame, i); });
    const by = BALL_YC - 200*tb, bs = persp(Math.max(LANE_TOP,by));
    if (by>LANE_TOP-40) ball(360, by, bs, frame*0.5, '', frame);
    for (let i=0;i<8;i++){ const a=i/8*Math.PI*2, k=easeOutCubic(tb/0.5); ctx.globalAlpha=Math.max(0,1-tb*1.6); sketch(circlePts(360+Math.cos(a)*90*k, PINY-50+Math.sin(a)*40*k, 16+20*k, 12+14*k, 12),true,760+i,'rgba(243,240,230,0.6)',2); }
    ctx.globalAlpha=1;
    if (tb<0.5){ const k=easeOutBack(tb/0.18), f2=tb<0.3?1:1-(tb-0.3)/0.2; ctx.save(); ctx.translate(360,820); ctx.scale(0.3+0.8*k,0.3+0.8*k); ctx.rotate(-0.08); ctx.globalAlpha=f2;
      const p=[]; for(let i=0;i<24;i++){ const a=i/24*Math.PI*2, rr2=i%2?78:130; p.push([Math.cos(a)*rr2*1.5, Math.sin(a)*rr2*0.8]); } sketch(p,true,950,YEL,5);
      hand(T.fx, 0, 4, 72, YEL, 'center', 300); ctx.restore(); ctx.globalAlpha=1; }
  }
  ctx.restore();
}
function coverScene(){ lane(); PINS.slice().sort((a,b)=>b.row-a.row).forEach((p,i)=>{ const q=pinPos(p); pin(q.x,q.y,q.s,0,p.row===0,1,4,i); }); const y=BALL_Y0+(BALL_YC-BALL_Y0)*0.8; ball(380, y, persp(y), 1, '', 4); }

