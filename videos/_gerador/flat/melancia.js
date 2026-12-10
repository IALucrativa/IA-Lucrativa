const CFG = { t1:'PAUSE QUANDO', t2:'A MELANCIA ESTOURAR', sub:'DUVIDO VOCÊ ACERTAR 0 ms', item:'QUEDA', arm:'human', theme:'melancia',
  A:[25,31,20,28,23,34,21,27], ST:[4,1,3,0,2,3,4,1] };
/*COMMON*/
function melon(){
  shape(el(0,0,60,45),'#3fae49');
  ctx.save(); el(0,0,60,45)(); ctx.clip(); ctx.strokeStyle='#22702c'; ctx.lineWidth=9;
  for (let i=-3;i<=3;i++){ ctx.beginPath(); for (let y=-46;y<=46;y+=4){ const x=i*17+Math.sin(y*0.22)*4*(1-Math.abs(y)/50)+i*Math.abs(y)*0.0; y>-46?ctx.lineTo(x*Math.sqrt(1-(y/46)**2)+0,y):ctx.moveTo(x*0.2,y); } ctx.stroke(); } ctx.restore();
  el(0,0,60,45)(); ctx.strokeStyle=INK; ctx.lineWidth=LW; ctx.stroke();
  shape(el(-24,-22,12,6,-0.5),'rgba(255,255,255,0.55)',0); line(0,-45,6,-54,INK,4);
}
function half(dir, seed){ // metade aberta (dir=-1 esquerda, 1 direita)
  ctx.save(); ctx.scale(dir,1);
  shape(()=>{ ctx.beginPath(); ctx.ellipse(0,0,46,40,0,-Math.PI/2,Math.PI/2); ctx.closePath(); },'#3fae49');
  shape(()=>{ ctx.beginPath(); ctx.ellipse(0,0,38,33,0,-Math.PI/2,Math.PI/2); ctx.closePath(); },'#f4f7d8',0);
  shape(()=>{ ctx.beginPath(); ctx.ellipse(0,0,33,28,0,-Math.PI/2,Math.PI/2); ctx.closePath(); },'#ff4d6d',3);
  const R=rng(seed); ctx.fillStyle=INK; for (let i=0;i<6;i++){ const a=-1.2+R()*2.4, r=10+R()*14; ctx.beginPath(); ctx.ellipse(Math.cos(a)*r,Math.sin(a)*r,2.5,4,a,0,7); ctx.fill(); }
  ctx.restore();
}
const OBJ = { w:120, base:45, handH:40, edgeOff:34, dx:56, land:42, spin:1.7,
  draw(x,y,rot){ ctx.save(); ctx.translate(x,y); ctx.rotate(rot); melon(); ctx.restore(); },
  after(tb,xl,f,ri,r){
    const k=eio(clamp(tb/0.16,0,1));
    shape(blob(xl,FL-8,36+80*k,8+12*k,ri+51,16,0.25),'#ff4d6d',4);
    drops(tb,xl,FL-34,ri*19+2,12,'#ff4d6d',7);
    shards(tb,xl,FL-34,ri*5+6,9,['#ff4d6d','#ff4d6d','#3fae49'],9,18,1.1);
    const R=rng(ri*7+3); for (let i=0;i<10;i++){ const ang=-Math.PI*(0.1+0.8*R()), sp=250+R()*350, [x,y]=proj(xl,FL-30,Math.cos(ang)*sp,Math.sin(ang)*sp,Math.max(0,tb),FL-3); ctx.fillStyle=INK; ctx.beginPath(); ctx.ellipse(x,y,3,5,ang,0,7); ctx.fill(); }
    for (const d of [-1,1]){ const [x,y,landed,tl]=proj(xl+d*8,FL-44,d*(170+40*ri%60),-300,Math.max(0,tb),FL-34), rot=d*(landed?0.0:0.6*(1-Math.min(tb,tl)/tl));
      ctx.save(); ctx.translate(x,y); ctx.rotate(rot); half(d, ri*3+(d>0?1:0)); ctx.restore(); }
  } };
