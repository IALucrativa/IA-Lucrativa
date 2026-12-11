# Uso: python3 build_flat.py <cena> <pasta_destino> [engine|engine_hq]   (cena = vaso|ovo|bolo)
import sys, os
D = os.path.dirname(os.path.abspath(__file__)); name, out = sys.argv[1], sys.argv[2]; eng_name = sys.argv[3] if len(sys.argv) > 3 else 'engine'
eng = open(f'{D}/{eng_name}.html').read(); sc = open(f'{D}/{name}.js').read().replace('/*COMMON*/', open(f'{D}/common.js').read())
os.makedirs(out, exist_ok=True)
open(f'{out}/{name}.html', 'w').write(eng.replace('/*SCENE*/', sc))
open(f'{out}/render.js', 'w').write(open(f'{D}/render_tpl.js').read().replace('__HTML__', f'{name}.html'))
open(f'{out}/audio.py', 'w').write(open(f'{D}/flat_audio.py').read())
FONT = {'engine_hq': 'Bangers.woff2', 'engine_neon': 'Audiowide.woff2'}
if eng_name in FONT:
    import shutil; shutil.copy(f'{D}/{FONT[eng_name]}', out)
print('built', name, eng_name)
