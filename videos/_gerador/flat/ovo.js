const CFG = { t1:'PAUSE QUANDO', t2:'O OVO ESPATIFAR', sub:'DUVIDO VOCÊ ACERTAR 0 ms', item:'QUEDA', arm:'human', theme:'ovo',
  A:[24,30,21,27,33,22,26,20], ST:[2,0,3,4,1,3,0,4] };
/*COMMON*/
const eggP=()=>{ ctx.beginPath(); ctx.moveTo(0,-34); ctx.bezierCurveTo(22,-34,30,0,28,10); ctx.bezierCurveTo(26,28,12,34,0,34); ctx.bezierCurveTo(-12,34,-26,28,-28,10); ctx.bezierCurveTo(-30,0,-22,-34,0,-34); ctx.closePath(); };
const OBJ = { w:74, base:44, handH:36, edgeOff:10, dx:72, land:40, spin:4.2,
  draw(x,y,rot){ ctx.save(); ctx.translate(x,y); ctx.rotate(rot); ctx.scale(1.3,1.3); shape(eggP,'#fff0d6',4); shape(el(-10,-12,6,11,0.4),'rgba(255,255,255,0.8)',0); ctx.restore(); },
  after(tb,xl,f,ri,r){
    const k=eio(clamp(tb/0.14,0,1)), k2=clamp(tb/0.5,0,1);
    shape(blob(xl+4,FL-6,24+70*k+10*k2,6+11*k,ri+21,14,0.22),'rgba(255,255,255,0.96)',4);
    const yy=FL-14-6*(1-k), sq=lerp(0.45,0.75,k);
    shape(el(xl+8,yy,22+3*k,22*sq),'#ffb81a',4); shape(el(xl+1,yy-7*sq,6,4,-0.3),'#fff3b0',0);
    drops(tb,xl,FL-20,ri*11+3,8,'#ffffff',6);
    // cascas
    const R=rng(ri*5+2);
    for (const s2 of [-1,1]){ const [x,y,landed,tl]=proj(xl+s2*10,FL-34,s2*(150+R()*90),-(380+R()*160),tb,FL-14), a=s2*(1.2+R())*Math.min(tb,tl)*8+(landed?0:0);
      ctx.save(); ctx.translate(x,y); ctx.rotate(a+(s2>0?Math.PI:0));
      shape(()=>{ ctx.beginPath(); ctx.moveTo(-24,0); ctx.lineTo(-16,-6); ctx.lineTo(-8,2); ctx.lineTo(0,-7); ctx.lineTo(8,1); ctx.lineTo(16,-6); ctx.lineTo(24,0); ctx.bezierCurveTo(24,20,-24,20,-24,0); ctx.closePath(); },'#fff0d6',4); ctx.restore(); }
    shards(tb,xl,FL-24,ri*9+4,6,['#fff0d6'],5,9,0.8);
  } };
