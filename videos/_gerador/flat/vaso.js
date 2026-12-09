const CFG = { t1:'PAUSE QUANDO', t2:'O VASO QUEBRAR', sub:'DUVIDO VOCÊ ACERTAR 0 ms', item:'QUEDA', arm:'cat', theme:'ceramica',
  A:[26,22,30,20,27,33,21,24], ST:[0,4,1,2,3,0,4,3] };
/*COMMON*/
function leaves(){
  for (const [a,l,c] of [[-0.9,62,'#3d9a42'],[0.85,58,'#3d9a42'],[-0.35,76,'#4cb050'],[0.3,72,'#4cb050'],[0,84,'#57c15c']]){
    ctx.save(); ctx.translate(0,-30); ctx.rotate(a); shape(el(0,-l/2,l*0.2,l/2),c,4); line(0,-4,0,-l+8,'rgba(0,0,0,0.25)',3); ctx.restore(); }
  shape(el(0,-112,11,11),'#ff6f91',4); shape(el(0,-112,4,4),'#ffd23f',0);
}
function pot(){
  shape(poly([[-36,-24],[36,-24],[26,36],[-26,36]]),'#d9733a'); line(-24,-14,-18,28,'rgba(255,255,255,0.22)',5);
  shape(rr(-42,-38,84,18,5),'#ea8a4c');
}
const OBJ = { w:84, base:36, handH:36, edgeOff:12, dx:78, land:34, spin:1.45,
  draw(x,y,rot){ ctx.save(); ctx.translate(x,y); ctx.rotate(rot); leaves(); pot(); ctx.restore(); },
  after(tb,xl,f,ri,r){
    const k=eio(clamp(tb/0.18,0,1));
    shape(blob(xl+6,FL-8,30+46*k,8+10*k,ri+11,12,0.18),'#6b4428',4);
    drops(tb,xl,FL-30,ri*13+5,9,'#7a4f30',6);
    // planta pula e deita
    const pk=clamp(tb/0.4,0,1), py=FL-26-70*Math.sin(pk*Math.PI)*(1-pk*0.4), px=xl+18+34*pk, pr=lerp(1.2,1.62,eio(pk));
    ctx.save(); ctx.translate(px,py); ctx.rotate(pr); ctx.translate(0,30); leaves(); ctx.restore();
    // fundo do vaso
    ctx.save(); ctx.translate(xl-30-20*k,FL-18); ctx.rotate(-0.35+0.1*k); shape(poly([[-30,-8],[-10,-16],[8,-6],[26,-14],[22,18],[-22,18]]),'#d9733a'); ctx.restore();
    shards(tb,xl,FL-30,ri*7+1,11,['#d9733a','#ea8a4c','#c4622c'],9,20);
  } };
