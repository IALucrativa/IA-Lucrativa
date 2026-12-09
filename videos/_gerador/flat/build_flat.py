# Uso: python3 build_flat.py <cena> <pasta_destino>   (cena = vaso|ovo|bolo)
import sys, os
D = os.path.dirname(os.path.abspath(__file__)); name, out = sys.argv[1], sys.argv[2]
eng = open(f'{D}/engine.html').read(); sc = open(f'{D}/{name}.js').read().replace('/*COMMON*/', open(f'{D}/common.js').read())
os.makedirs(out, exist_ok=True)
open(f'{out}/{name}.html', 'w').write(eng.replace('/*SCENE*/', sc))
open(f'{out}/render.js', 'w').write(open(f'{D}/render_tpl.js').read().replace('__HTML__', f'{name}.html'))
open(f'{out}/audio.py', 'w').write(open(f'{D}/flat_audio.py').read())
print('built', name)
