const CFG = { t1:'PAUSE QUANDO', t2:'O BOLO CAIR NO CHÃO', sub:'DUVIDO VOCÊ ACERTAR 0 ms', item:'QUEDA', arm:'human', theme:'bolo',
  A:[28,23,32,21,26,34,22,25], ST:[1,0,3,4,2,3,4,0] };
/*COMMON*/
function candle(x,f,lit=true){ shape(rr(x-5,-56,10,30,3),'#7ec8ff',3.5); line(x-4,-48,x+4,-44,'#ffffff',3); line(x-4,-38,x+4,-34,'#ffffff',3); line(x,-56,x,-62,INK,3);
  if (lit){ const fl=Math.sin(f*1.7+x)*2; shape(()=>{ ctx.beginPath(); ctx.moveTo(x,-82+fl); ctx.quadraticCurveTo(x+9,-66,x,-60); ctx.quadraticCurveTo(x-9,-66,x,-82+fl); ctx.closePath(); },'#ffb020',3); shape(el(x,-66,3,5),'#fff3b0',0); } }
function cake(f,lit){
  shape(el(0,40,64,9),'#eef0f6',4);
  shape(rr(-50,-6,100,44,8),'#f3cc8c'); shape(rr(-50,12,100,8,0),'#d9476a',0); line(-50,12,50,12,INK,3); line(-50,20,50,20,INK,3);
  shape(()=>{ ctx.beginPath(); ctx.moveTo(-52,-4); ctx.quadraticCurveTo(-52,-26,-30,-26); ctx.lineTo(30,-26); ctx.quadraticCurveTo(52,-26,52,-4);
    for (const [dx,l] of [[40,14],[22,8],[4,18],[-16,9],[-36,16]]){ ctx.lineTo(dx+6,-4); ctx.quadraticCurveTo(dx+6,-4+l,dx,-4+l); ctx.quadraticCurveTo(dx-6,-4+l,dx-6,-4); } ctx.lineTo(-52,-4); ctx.closePath(); },'#ff8fb8',4);
  candle(-22,f,lit); candle(22,f,lit); shape(el(0,-36,10,10),'#e8263c',4); shape(el(-3,-39,3,3),'rgba(255,255,255,0.8)',0); line(0,-46,6,-58,INK,3);
}
const OBJ = { w:104, base:48, handH:30, edgeOff:30, dx:60, land:34, spin:3.0,
  draw(x,y,rot,f){ ctx.save(); ctx.translate(x,y); ctx.rotate(rot); cake(f,true); ctx.restore(); },
  after(tb,xl,f,ri,r){
    const k=eio(clamp(tb/0.15,0,1));
    shape(blob(xl,FL-10,40+50*k,10+12*k,ri+31,14,0.25),'#ff8fb8',4);
    shape(blob(xl-8,FL-24,30+22*k,14+6*k,ri+41,10,0.2),'#f3cc8c',4);
    drops(tb,xl,FL-30,ri*17+9,10,'#ff8fb8',7);
    shards(tb,xl,FL-30,ri*3+8,7,['#f3cc8c','#d9476a'],8,15,0.8);
    // prato de ponta-cabeca em cima
    ctx.save(); ctx.translate(xl-4,FL-40-6*(1-k)); ctx.rotate(0.08); shape(el(0,0,60,9),'#eef0f6',4); shape(el(0,-6,40,6),'#dfe2ea',3); ctx.restore();
    // cereja rolando pra direita
    const ck=clamp(tb/0.7,0,1), [cx0,cy0]=proj(xl+10,FL-60,220,-420,Math.min(tb,0.35),FL-12), cx=cx0+(tb>0.35?120*(1-Math.exp(-(tb-0.35)*4)):0);
    shape(el(cx,cy0,10,10),'#e8263c',4); line(cx,cy0-10,cx+6,cy0-20,INK,3);
    // velas voando + fumacinha
    const R=rng(ri*3+5); for (const s2 of [-1,1]){ const [x,y,landed,tl]=proj(xl+s2*14,FL-40,s2*(120+R()*120),-(500+R()*200),tb,FL-8);
      ctx.save(); ctx.translate(x,y); ctx.rotate((landed?1:0)*Math.PI/2*s2+s2*Math.min(tb,tl)*12); ctx.translate(0,40); candle(0,f,false); ctx.restore();
      if (tb<0.6){ ctx.fillStyle=`rgba(200,200,210,${0.5*(1-tb/0.6)})`; el(xl+s2*10,FL-60-tb*160,10+tb*30,10+tb*30)(); ctx.fill(); } }
  } };
