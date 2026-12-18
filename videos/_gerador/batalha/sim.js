/* ===== simulacao pedra-papel-tesoura de particulas (deterministica) ===== */
function simRng(seed){ return ()=>{ seed|=0; seed=seed+0x6D2B79F5|0; let t=Math.imul(seed^seed>>>15,1|seed); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
function simulate(o){
  const n0=o.n0||35, N=n0*3, CX=360, CY=o.cy||625, R0=o.r0||370, RMIN=o.rmin||205, SH0=o.sh0||90, SHR=o.shr||0.34, r=11, MAXF=o.maxf||1200, HOLD=o.hold||110;
  const rnd=simRng(o.seed), beats=(a,b)=>b===(a+2)%3;
  const NRM=[[0,1],[-0.8660254,-0.5],[0.8660254,-0.5]];
  const Rof=f=>f<SH0?R0:Math.max(RMIN,R0-(f-SH0)*SHR);
  const P=[]; const cen=[[CX,CY-R0*0.42],[CX-R0*0.42,CY+R0*0.26],[CX+R0*0.42,CY+R0*0.26]];
  const inside=(x,y,R,m)=>NRM.every(([nx,ny])=>R/2-((x-CX)*nx+(y-CY)*ny)>m);
  for(let t=0;t<3;t++) for(let k=0;k<n0;k++){ let x,y,tries=0; do{ const a=rnd()*6.283, d=Math.sqrt(rnd())*R0*0.3; x=cen[t][0]+Math.cos(a)*d; y=cen[t][1]+Math.sin(a)*d; tries++; } while(!inside(x,y,R0,r+2) && tries<50);
    P.push({x,y,vx:0,vy:0,t,wa:rnd()*6.283,sp:2.1*(0.85+rnd()*0.3),lc:-99}); }
  const X=[],Y=[],T=[],L=[],RR=[],ev=[]; let endF=-1, f=0, winner=-1;
  for(f=0; f<MAXF+HOLD; f++){
    const R=Rof(f);
    // decidir direcao
    for(const p of P){ let bp=null,bd=1e9,qp=null,qd=1e9;
      for(const q of P){ if(q===p) continue; const dx=q.x-p.x, dy=q.y-p.y, d=dx*dx+dy*dy; if(beats(p.t,q.t)&&d<bd){bd=d;bp=q;} else if(beats(q.t,p.t)&&d<qd){qd=d;qp=q;} }
      let dx=0,dy=0; if(bp){ const d=Math.sqrt(bd)+1e-6; dx+=(bp.x-p.x)/d; dy+=(bp.y-p.y)/d; }
      if(qp){ const d=Math.sqrt(qd)+1e-6; if(d<170){ const w=1.35*(1-d/170)+0.25; dx+=(p.x-qp.x)/d*w; dy+=(p.y-qp.y)/d*w; } }
      p.wa+=(rnd()-0.5)*0.5; dx+=Math.cos(p.wa)*0.45; dy+=Math.sin(p.wa)*0.45;
      const m=Math.hypot(dx,dy)+1e-6, sp=f<20?p.sp*f/20:p.sp; p.vx=p.vx*0.86+dx/m*sp*0.14; p.vy=p.vy*0.86+dy/m*sp*0.14; }
    for(const p of P){ p.x+=p.vx; p.y+=p.vy; }
    // contato: conversao + separacao
    const conv=[0,0,0];
    for(let i=0;i<N;i++) for(let j=i+1;j<N;j++){ const a=P[i], b=P[j], dx=b.x-a.x, dy=b.y-a.y, d2=dx*dx+dy*dy; if(d2>=4*r*r) continue; const d=Math.sqrt(d2)+1e-6;
      if(a.t!==b.t && a.lc!==f && b.lc!==f){ if(beats(a.t,b.t)){ b.t=a.t; b.lc=f; conv[a.t]++; } else { a.t=b.t; a.lc=f; conv[b.t]++; } }
      const push=(2*r-d)/2; a.x-=dx/d*push; a.y-=dy/d*push; b.x+=dx/d*push; b.y+=dy/d*push; }
    conv.forEach((c,t)=>{ if(c) ev.push([f,t,c]); });
    // paredes
    for(const p of P) for(const [nx,ny] of NRM){ const dd=R/2-((p.x-CX)*nx+(p.y-CY)*ny); if(dd<r){ p.x-=nx*(r-dd); p.y-=ny*(r-dd); const vn=p.vx*nx+p.vy*ny; if(vn>0){ p.vx-=1.6*vn*nx; p.vy-=1.6*vn*ny; } } }
    X.push(P.map(p=>p.x)); Y.push(P.map(p=>p.y)); T.push(P.map(p=>p.t)); L.push(P.map(p=>p.lc)); RR.push(R);
    if(endF<0){ const c=[0,0,0]; P.forEach(p=>c[p.t]++); const w=c.findIndex(v=>v===N); if(w>=0){ endF=f; winner=w; } else if(f>=MAXF) break; }
    if(endF>=0 && f>=endF+HOLD-1) break;
  }
  return { N, n0, X, Y, T, L, R:RR, ev, endF, winner, total:X.length, CX, CY, R0, SH0, r };
}
function drama(s){ if(s.winner<0) return null; let lead=-1, ch=0, minW=1e9, maxW=0; for(let f=0;f<=s.endF;f++){ const c=[0,0,0]; s.T[f].forEach(t=>c[t]++); const l=c.indexOf(Math.max(...c)); if(f>60 && l!==lead && lead>=0) ch++; lead=l; if(f>90){ minW=Math.min(minW,c[s.winner]); maxW=Math.max(maxW,c[(s.winner+1)%3],c[(s.winner+2)%3]); } }
  return { endF:s.endF, winner:s.winner, changes:ch, minWinner:minW, maxOther:maxW }; }
if (typeof module!=='undefined') module.exports={ simulate, drama };
