# ---------------- TOMADA (gambiarra de Natal) ----------------
TH['tomada'] = dict(title='Pare a Tomada', word='ENERGIA', approach='[54, 42, 60, 45, 57, 39, 63]', style='[0, 4, 1, 2, 3, 4, 1]', bands='[6, 8, 7, 9, 8, 10, 12]', subtle=True,
T=_T('PARE ANTES DA TOMADA PEGAR FOGO','TOMADA','APARELHOS',"['FRIA','ESQUENTANDO','SOLTANDO FAÍSCA','QUASE!','AGORA!','QUEIMOU!']",'TOMADAS','BZZZT!'),
tint=('#140c03','rgba(255,159,67,0.05)','rgba(255,159,67,0)','rgba(255,159,67,0.10)'), cover_n='12',
geo="const TABLE_Y = 968, FLOOR = 1080, OX = 360, OY = 660;\n"+_EV(26),
draw=_FACE+r"""
let LIGHTS_ON = 1;
function background(){
  ctx.fillStyle='#2a2440'; ctx.fillRect(0,0,W,FLOOR);
  ctx.fillStyle='rgba(255,255,255,0.035)'; for (let x=0;x<W;x+=46) ctx.fillRect(x,380,20,FLOOR-380);
  const fl=ctx.createLinearGradient(0,FLOOR,0,H); fl.addColorStop(0,'#5a3a22'); fl.addColorStop(1,'#2e1d12'); ctx.fillStyle=fl; ctx.fillRect(0,FLOOR,W,H-FLOOR);
  ctx.fillStyle='rgba(0,0,0,0.18)'; for (let x=0;x<W;x+=90) ctx.fillRect(x,FLOOR,3,H-FLOOR);
  ctx.fillStyle='#e8dcc8'; ctx.fillRect(0,FLOOR-14,W,14);
  const o=ctx.createLinearGradient(0,0,0,600); o.addColorStop(0,'rgba(6,6,14,0.96)'); o.addColorStop(0.65,'rgba(6,6,14,0.6)'); o.addColorStop(1,'rgba(6,6,14,0)'); ctx.fillStyle=o; ctx.fillRect(0,0,W,600);
}
function stringLights(frame, e){
  const LC=['#ff4d5e','#f5c842','#00c6ff','#7cff6b','#ff5fd2'];
  ctx.strokeStyle='#14301f'; ctx.lineWidth=3; ctx.beginPath(); for (let x=-10;x<=W+10;x+=10){ const y=440+Math.abs(Math.sin(x/180*Math.PI))*34; x>-10?ctx.lineTo(x,y):ctx.moveTo(x,y); } ctx.stroke();
  for (let i=0;i<14;i++){ const x=14+i*52, y=440+Math.abs(Math.sin(x/180*Math.PI))*34+10, c=LC[i%5];
    let on=LIGHTS_ON*(((i+Math.floor(frame/5))%3)!==0 ? 1:0.25); if (e>0.6 && LIGHTS_ON) on*= (Math.sin(frame*1.9+i*2.3)>-0.2?1:0.15);
    if (on>0.5){ const g=ctx.createRadialGradient(x,y+8,2,x,y+8,30); g.addColorStop(0,c+'aa'); g.addColorStop(1,c+'00'); ctx.fillStyle=g; ctx.fillRect(x-30,y-22,60,60); }
    ctx.fillStyle='#2a3a2a'; ctx.fillRect(x-4,y-6,8,7); ctx.globalAlpha=0.35+0.65*on; ctx.fillStyle=c; ctx.beginPath(); ctx.ellipse(x,y+8,7,10,0,0,7); ctx.fill(); ctx.globalAlpha=1; }
}
function tree(frame, e){
  const tx=600, LC=['#ff4d5e','#f5c842','#00c6ff','#ff5fd2'];
  ctx.fillStyle='#5a3a22'; ctx.fillRect(tx-12,FLOOR-60,24,46);
  for (const [y,w] of [[FLOOR-60,110],[FLOOR-140,90],[FLOOR-210,66]]){ ctx.fillStyle='#1f7a3f'; ctx.beginPath(); ctx.moveTo(tx-w,y); ctx.lineTo(tx,y-110); ctx.lineTo(tx+w,y); ctx.closePath(); ctx.fill(); ctx.fillStyle='rgba(0,0,0,0.15)'; ctx.beginPath(); ctx.moveTo(tx,y-110); ctx.lineTo(tx+w,y); ctx.lineTo(tx+w*0.4,y); ctx.closePath(); ctx.fill(); }
  const P=[[-60,-80],[40,-100],[-20,-150],[50,-180],[-40,-210],[10,-250],[70,-70],[-80,-70],[0,-110]];
  P.forEach(([dx,dy],i)=>{ const on=LIGHTS_ON && ((i+Math.floor(frame/4))%2===0); ctx.fillStyle=on?LC[i%4]:'#3a3a44'; if (on){ ctx.shadowColor=LC[i%4]; ctx.shadowBlur=14; } ctx.beginPath(); ctx.arc(tx+dx,FLOOR+dy,7,0,7); ctx.fill(); ctx.shadowBlur=0; });
  ctx.fillStyle=LIGHTS_ON?'#f5c842':'#6a6040'; ctx.beginPath(); for (let i=0;i<10;i++){ const a=-Math.PI/2+i*Math.PI/5, r=i%2?9:20; ctx.lineTo(tx+Math.cos(a)*r, FLOOR-332+Math.sin(a)*r); } ctx.closePath(); ctx.fill();
}
function cord(x1,y1,cx,cy,x2,y2,col){ ctx.strokeStyle='#0b0b10'; ctx.lineWidth=11; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(x1,y1); ctx.quadraticCurveTo(cx,cy,x2,y2); ctx.stroke(); ctx.strokeStyle=col; ctx.lineWidth=7; ctx.stroke(); }
function plug(x,y,ang,col){ ctx.save(); ctx.translate(x,y); ctx.rotate(ang); ctx.fillStyle='#c9ccd4'; ctx.fillRect(-4,-14,4,10); ctx.fillRect(-4,4,4,10); ctx.fillStyle=col; rr(0,-22,40,44,8); ctx.fill(); ctx.strokeStyle='rgba(0,0,0,0.35)'; ctx.lineWidth=2; ctx.stroke(); ctx.fillStyle='rgba(255,255,255,0.18)'; ctx.fillRect(6,-18,6,36); ctx.restore(); }
function spark(x,y,sz,seed,alpha=1){ const R=rng(seed); ctx.save(); ctx.globalAlpha=alpha; ctx.shadowColor='#ffd23f'; ctx.shadowBlur=18; ctx.strokeStyle='#fff6c0'; ctx.lineWidth=3; ctx.lineCap='round';
  for (let k=0;k<5;k++){ let a=R()*Math.PI*2, px=x, py=y; ctx.beginPath(); ctx.moveTo(px,py); for (let s=0;s<3;s++){ px+=Math.cos(a)*sz*(0.4+R()*0.5); py+=Math.sin(a)*sz*(0.4+R()*0.5); a+=(R()-0.5)*1.4; ctx.lineTo(px,py); } ctx.stroke(); }
  ctx.fillStyle='#ffffff'; ctx.beginPath(); ctx.arc(x,y,sz*0.18,0,7); ctx.fill(); ctx.restore(); }
function heatCol(base, e){ const k=Math.pow(e,1.6)*0.7, A=[parseInt(base.slice(1,3),16),parseInt(base.slice(3,5),16),parseInt(base.slice(5,7),16)], B=[255,110,50]; return `rgb(${A.map((v,i)=>Math.round(v+(B[i]-v)*k)).join(',')})`; }
function outletSet(e, letter, worry, frame, jx){
  // espelho da tomada
  ctx.fillStyle='#ece6da'; rr(OX-70,OY-100,140,200,16); ctx.fill(); ctx.strokeStyle='#b8ae9c'; ctx.lineWidth=3; ctx.stroke();
  if (e>0.45){ const g=ctx.createRadialGradient(OX,OY,10,OX,OY,140); g.addColorStop(0,`rgba(30,20,10,${0.5*(e-0.45)})`); g.addColorStop(1,'rgba(30,20,10,0)'); ctx.fillStyle=g; ctx.fillRect(OX-150,OY-150,300,300); }
  // cabos (atras)
  cord(OX-150+jx, OY+40, 60, 900, 40, FLOOR-4, '#f2f2ee');
  cord(OX-200+jx, OY-40, 90, 640, -20, 760, '#ff9f43');
  cord(OX+130+jx, OY, 560, 760, 560, FLOOR-120, '#1f7a3f');
  cord(OX+jx, OY+110, OX-10, 900, OX+60, FLOOR-4, '#2b2f3a');
  // benjamim extra na esquerda (gambiarra)
  const hc=heatCol('#f4f1ea',e);
  ctx.fillStyle=heatCol('#f4f1ea',e*0.8); rr(OX-230+jx,OY-46,92,92,20); ctx.fill(); ctx.strokeStyle='rgba(0,0,0,0.3)'; ctx.lineWidth=2.5; ctx.stroke();
  plug(OX-200+jx, OY-46, -Math.PI/2, '#ff9f43'); plug(OX-176+jx, OY+46, Math.PI/2, '#f2f2ee');
  // faiscas
  const R=rng(Math.floor(frame/2)*37+5), spots=[[OX-140,OY],[OX+140,OY],[OX,OY+165],[OX-184,OY-80],[OX-160,OY+90]];
  const n=Math.floor(e*e*4+(R()<e?1:0)); for (let k=0;k<n;k++){ const [sx2,sy2]=spots[Math.floor(R()*spots.length)]; if (R()<0.25+0.6*e) spark(sx2+jx,sy2,20+24*e,frame*7+k); }
  // benjamim principal (com carinha)
  ctx.save(); if (e>0.5){ ctx.shadowColor='rgba(255,110,50,0.8)'; ctx.shadowBlur=30*(e-0.5)*2; }
  ctx.fillStyle=hc; rr(OX-90+jx,OY-70,180,150,34); ctx.fill(); ctx.restore();
  ctx.strokeStyle='rgba(0,0,0,0.3)'; ctx.lineWidth=3; rr(OX-90+jx,OY-70,180,150,34); ctx.stroke();
  ctx.fillStyle='rgba(255,255,255,0.35)'; rr(OX-78+jx,OY-60,40,12,6); ctx.fill();
  plug(OX-90+jx, OY, Math.PI, '#ffffff'); plug(OX+90+jx, OY, 0, '#1f7a3f'); plug(OX+jx, OY+80, Math.PI/2, '#2b2f3a');
  face(OX+jx, OY-22, 11, worry, frame, false, '#2a1a1a', '#2a1a1a');
  if (letter) text(letter, OX+jx, OY+44, 34, 'rgba(40,30,30,0.35)', 900);          // letra (falsas em todo frame, certa no 0 ms)
  // calor
  if (e>0.35){ ctx.strokeStyle=`rgba(255,160,80,${0.5*(e-0.35)})`; ctx.lineWidth=3; for (let k=-1;k<=1;k++){ ctx.beginPath(); for (let y=0;y<80;y+=6){ const x=OX+k*50+Math.sin(y*0.12+frame*0.4+k)*7; y?ctx.lineTo(x,OY-90-y):ctx.moveTo(x,OY-90-y); } ctx.stroke(); } }
  // fumacinha
  if (e>0.55){ const n=Math.floor(8*(e-0.55)/0.45)+1; for (let k=0;k<n;k++){ const age=((frame*1.2+k*13)%40)/40; ctx.fillStyle=`rgba(70,70,80,${(1-age)*0.45})`; ctx.beginPath(); ctx.arc(OX+jx+20*Math.sin(k*2+age*3), OY-80-age*170, 10+age*26, 0, 7); ctx.fill(); } }
}
function blackout(tb){ const k=clamp((tb-0.12)/0.1,0,1); if (k<=0) return; const fl=(tb>0.5&&tb<0.56)?0.4:1; ctx.fillStyle=`rgba(4,4,10,${0.78*k*fl})`; ctx.fillRect(0,380,W,H-380); }
function scene(ri, round, lf, e, gold, broke, worry, jitter, frame){
  if (!broke){ LIGHTS_ON=1; stringLights(frame, e); tree(frame, e); outletSet(e, letterAt(ri, lf, round.A, frame), worry, frame, jitter*1.6); return; }
  const tb=(lf-round.A)/FPS; LIGHTS_ON=0; stringLights(frame,1); tree(frame,1);
  // tomada queimada
  ctx.fillStyle='#ece6da'; rr(OX-70,OY-100,140,200,16); ctx.fill();
  const sc=ctx.createRadialGradient(OX,OY,10,OX,OY,170); sc.addColorStop(0,'rgba(10,8,6,0.95)'); sc.addColorStop(1,'rgba(10,8,6,0)'); ctx.fillStyle=sc; ctx.fillRect(OX-180,OY-180,360,360);
  cord(OX-60, OY+40, 60, 900, 40, FLOOR-4, '#f2f2ee'); cord(OX+70, OY+40, OX-10, 900, OX+60, FLOOR-4, '#2b2f3a');
  // pedacos voando
  const R=rng(round.start*11+3), g=2200;
  for (let i=0;i<16;i++){ const a=R()*Math.PI*2, sp=300+R()*700, x=OX+Math.cos(a)*sp*tb, y=OY+Math.sin(a)*sp*tb+0.5*g*tb*tb; if (y>FLOOR) continue;
    ctx.save(); ctx.translate(x,y); ctx.rotate(tb*(6+i)); ctx.fillStyle=i%4===0?'#ff9f43':i%4===1?'#1f7a3f':'#d8d2c4'; rr(-12,-8,24+R()*14,16,4); ctx.fill(); ctx.restore(); }
  if (tb<0.4) for (let k=0;k<8;k++){ const a=k/8*Math.PI*2+0.3, r=40+tb*700; spark(OX+Math.cos(a)*r*0.6, OY+Math.sin(a)*r*0.6, 40*(1-tb/0.4)+10, round.start+k, 1-tb/0.4); }
  if (tb<0.1){ ctx.fillStyle=`rgba(255,244,200,${0.75*(1-tb/0.1)})`; ctx.fillRect(0,0,W,H); }
  blackout(tb);
  for (let k=0;k<10;k++){ const age=clamp(tb*1.6-k*0.05,0,1); if (age<=0) continue; ctx.fillStyle=`rgba(60,60,70,${0.55*(1-age*0.6)})`; ctx.beginPath(); ctx.arc(OX+Math.sin(k*1.9)*40*age, OY-age*300-k*8, 20+age*50, 0, 7); ctx.fill(); }
  fx(T.fx, 360, 520, tb, '#c2410c');
}
function coverScene(){ ctx.translate(0,-70); stringLights(4,0.9); tree(4,0.9); outletSet(0.9,'',1,4,0); spark(OX-140,OY,46,3); spark(OX+140,OY+10,40,9); spark(OX,OY+130,36,5); }
""")
