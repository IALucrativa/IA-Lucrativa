const G = 2400;
function proj(x0,y0,vx,vy,t,fy){ // posicao com gravidade; para no chao fy
  const tl=(-vy+Math.sqrt(vy*vy+2*G*(fy-y0)))/G; if (t<tl) return [x0+vx*t, y0+vy*t+0.5*G*t*t, 0, t];
  return [x0+vx*tl+vx*0.15*(1-Math.exp(-(t-tl)*8)), fy, 1, tl]; }
function shardPath(R,s){ const n=3+Math.floor(R()*2), pts=[]; for (let i=0;i<n;i++){ const a=i/n*Math.PI*2+R()*0.8, rr2=s*(0.5+R()*0.6); pts.push([Math.cos(a)*rr2, Math.sin(a)*rr2]); } return pts; }
function shards(tb,xl,yl,seed,n,cols,smin,smax,spd=1){
  const R=rng(seed);
  for (let i=0;i<n;i++){ const ang=-Math.PI*(0.08+0.84*R()), sp=(220+R()*420)*spd, s=smin+R()*(smax-smin), pts=shardPath(R,s), col=cols[i%cols.length], spin=(R()-0.5)*16;
    const [x,y,landed,tl]=proj(xl+(R()-0.5)*30, yl, Math.cos(ang)*sp, Math.sin(ang)*sp, tb, FL-3);
    ctx.save(); ctx.translate(x,y); ctx.rotate(spin*Math.min(tb,tl)); shape(poly(pts),col,3.5); ctx.restore(); }
}
function drops(tb,xl,yl,seed,n,col,r0){
  const R=rng(seed); for (let i=0;i<n;i++){ const ang=-Math.PI*(0.15+0.7*R()), sp=200+R()*380, [x,y,landed]=proj(xl,yl,Math.cos(ang)*sp,Math.sin(ang)*sp,tb,FL-2), r=r0*(0.6+R()*0.6);
    if (landed) shape(el(x,y,r*1.6,r*0.5),col,2.5); else shape(el(x,y,r,r),col,2.5); }
}
