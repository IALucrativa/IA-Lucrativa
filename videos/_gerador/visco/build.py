# Uso: python3 build.py <receita> <pasta_destino>   (receitas em VARS)
import sys, os, json
D = os.path.dirname(os.path.abspath(__file__))
VARS = {
 'burger': dict(items=['bunB','lettuce','patty','cheese','tomato','onion','patty','cheese','bunT']),
}
name, out = sys.argv[1], sys.argv[2]; os.makedirs(out, exist_ok=True)
cfg = 'const CFG = ' + json.dumps(VARS[name], ensure_ascii=False) + ';'
open(f'{out}/{name}.html', 'w').write(open(f'{D}/engine.html').read().replace('/*CFG*/', cfg))
open(f'{out}/render.js', 'w').write(open(f'{D}/render_tpl.js').read().replace('__HTML__', f'{name}.html'))
open(f'{out}/audio.py', 'w').write(open(f'{D}/audio.py').read())
print('built', name)
