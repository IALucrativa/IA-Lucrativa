s=open('torre/torre.html').read()
def R(a,b):
    global s
    assert a in s, a[:60]; s=s.replace(a,b)
R('<title>Pare a Torre</title>','<title>Pare o Dominó</title>')
R('const WORD = "CUIDADO"','const WORD = "REINADO"')
R('const APPROACH = [57, 42, 63, 48, 54, 39, 60];','const APPROACH = [60, 45, 54, 42, 63, 48, 39];')
R('const STYLE    = [1, 3, 4, 0, 2, 1, 4];','const STYLE    = [1, 0, 3, 1, 0, 3, 1];')
R("t1:'PARE ANTES DA', t2:'TORRE DE BLOCOS CAIR'","t1:'PARE ANTES DO DOMINÓ', t2:'DERRUBAR O REI'")
R("item:'torre', count:'balanço', st:['FIRME','BALANÇANDO','TREMENDO','QUASE!','AGORA!','CAIU!'], fx:'CATAPLOFT!'",
  "item:'rei', count:'dominós', st:['EM PÉ','CAINDO','CHEGANDO','QUASE!','AGORA!','PLOFT!'], fx:'PLOFT!'")
a=s.index('/* ================= CENA: TORRE DE BLOCOS'); b=s.index('/* ================= FINAL')
s=s[:a]+open('/tmp/claude-0/-home-user-IA-Lucrativa/cf9f494a-2ac2-543d-b0e1-8c1c84ae0be6/scratchpad/domino_scene.js').read()+s[b:]
i=s.index("  ctx.save(); ctx.translate(0,40); floor(0);")
j=s.index("ctx.restore();\n", i)+len("ctx.restore();\n")
s=s[:i]+"  ctx.save(); ctx.translate(0,40); ground(); for (let i=0;i<ND;i++) domino(i, domAngle(i,0.88), 8); landPuffs(0.88,8); king('',1,8); ctx.restore();\n"+s[j:]
R("window.META = { theme:'torre',","window.META = { theme:'domino',")
for bad in ('towerPose(','block(','collapse(','floor(0)'): assert bad not in s, bad
open('domino/domino.html','w').write(s)
print('ok')
