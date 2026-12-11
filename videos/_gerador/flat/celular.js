const CFG = { t1:'PAUSE QUANDO', t2:'O CELULAR BATER', sub:'DUVIDO VOCÊ ACERTAR 0 ms', item:'QUEDA', arm:'human', theme:'celular',
  A:[23,29,21,32,26,20,30,24], ST:[0,3,4,1,2,4,3,0] };
/*COMMON*/
function phone(f, cracked, glitch){
  shape(rr(-30,-54,60,108,12),'#5a6a9a');
  ctx.save(); rr(-24,-46,48,90,6)(); ctx.clip();
  const g=ctx.createLinearGradient(0,-46,0,44); g.addColorStop(0,glitch?'#ff2bd6':'#3a1a7a'); g.addColorStop(1,glitch?'#2bf0ff':'#ff2bd6'); ctx.fillStyle=g; ctx.fillRect(-24,-46,48,90);
  const IC=['#2bf0ff','#ffe14a','#7dff6a','#ff7a3d'];
  for (let i=0;i<3;i++) for (let j=0;j<4;j++) if (!glitch){ ctx.fillStyle=IC[(i+j)%4]; ctx.beginPath(); ctx.roundRect(-18+i*13,-36+j*16,9,9,2); ctx.fill(); }
  if (glitch){ const R=rng(f*3); for (let k=0;k<6;k++){ ctx.fillStyle=R()<0.5?'#000':'#fff'; ctx.fillRect(-24,-46+R()*90,48,2+R()*6); } }
  if (cracked){ ctx.shadowColor='#ffffff'; ctx.shadowBlur=8; ctx.strokeStyle='#ffffff'; ctx.lineWidth=2; const R=rng(11), cx=8, cy=10;
    for (let k=0;k<9;k++){ let x=cx, y=cy; const a=k/9*Math.PI*2+R()*0.4; ctx.beginPath(); ctx.moveTo(x,y); for (let s=0;s<4;s++){ x+=Math.cos(a+(R()-0.5)*0.8)*16; y+=Math.sin(a+(R()-0.5)*0.8)*16; ctx.lineTo(x,y); } ctx.stroke(); }
    ctx.beginPath(); ctx.arc(cx,cy,9,0,7); ctx.stroke(); }
  ctx.restore();
  shape(rr(-8,-51,16,4,2),'#1a1a2a',0);
}
const OBJ = { w:75, base:68, handH:62, edgeOff:18, dx:74, land:38, spin:4.71,
  draw(x,y,rot,f){ ctx.save(); ctx.translate(x,y); ctx.rotate(rot); ctx.scale(1.25,1.25); phone(f,false,false); ctx.restore(); },
  after(tb,xl,f,ri,r){
    if (tb<0) { ctx.save(); ctx.translate(xl,FL-OBJ.land); ctx.rotate(OBJ.spin); ctx.scale(1.25,1.25); phone(f,false,false); ctx.restore(); return; }
    const hop=tb<0.3? Math.sin(tb/0.3*Math.PI)*34 : (tb<0.45? Math.sin((tb-0.3)/0.15*Math.PI)*8 : 0), rot=OBJ.spin+(tb<0.45? Math.sin(tb*30)*0.12*(1-tb/0.45) : 0);
    ctx.save(); ctx.translate(xl+30*Math.min(tb,0.45)/0.45,FL-38-hop); ctx.rotate(rot); ctx.scale(1.25,1.25); phone(f,true,tb>0.1 && Math.floor(f/2)%2===0); ctx.restore();
    shards(tb,xl,FL-30,ri*7+4,12,['#bfe8ff','#2bf0ff','#ff2bd6'],4,9,1.0);
    // capinha / bateria voando
    const [bx,by,landed,tl]=proj(xl-10,FL-40,-180,-420,tb,FL-10); ctx.save(); ctx.translate(bx,by); ctx.rotate(Math.min(tb,tl)*14); shape(rr(-12,-8,24,16,3),'#7dff6a',4); ctx.restore();
  } };
