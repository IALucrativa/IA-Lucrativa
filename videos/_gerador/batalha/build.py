# Uso: python3 build.py <variante> <pasta_destino>   (variantes em VARS; seed escolhe a partida — use seeds.js p/ achar viradas)
import sys, os, json
D = os.path.dirname(os.path.abspath(__file__))
ELEM = [dict(name='ÁGUA', col='#3fb6ff', icon='drop', verb='apaga'), dict(name='PLANTA', col='#5cd13a', icon='leaf', verb='bebe'), dict(name='FOGO', col='#ff7a1a', icon='fire', verb='queima')]
VARS = {
 'triangulo': dict(types=ELEM, seed=5, stage='FASE: TRIÂNGULO', hook='QUEM VAI GANHAR? COMENTA AGORA!', endHook='ACERTOU? CONTA AQUI NOS COMENTÁRIOS'),
}
name, out = sys.argv[1], sys.argv[2]; os.makedirs(out, exist_ok=True)
cfg = 'const CFG = ' + json.dumps(VARS[name], ensure_ascii=False) + ';'
html = open(f'{D}/engine.html').read().replace('/*SIM*/', open(f'{D}/sim.js').read()).replace('/*CFG*/', cfg)
open(f'{out}/{name}.html', 'w').write(html)
open(f'{out}/render.js', 'w').write(open(f'{D}/render_tpl.js').read().replace('__HTML__', f'{name}.html'))
open(f'{out}/audio.py', 'w').write(open(f'{D}/audio.py').read())
print('built', name)
