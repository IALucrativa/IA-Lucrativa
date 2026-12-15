# Uso: python3 build.py <variante> <pasta_destino>   (variantes em VARS)
import sys, os, json
D = os.path.dirname(os.path.abspath(__file__))
VARS = {
 'ovelhas': dict(engine='engine_conta', audio='audio_conta', t1='CONTE OS DOIS AO MESMO TEMPO', t2='EM CIMA: OVELHAS BRANCAS  •  EMBAIXO: PEIXES', t3='A ovelha preta e a bota NÃO contam 😈',
   q='QUANTAS? QUANTOS?', c1='CONTE OS DOIS', c2='AO MESMO TEMPO 🧠', tagTop='#3b5bdb', tagBot='#e8590c', seeds=[31, 47], decoy=[0.22, 0.2], count=660),
 'natal': dict(t1='VOCÊ TEM 2 CÉREBROS? 🎄', t2='SIGA A ESTRELA E A BOLINHA AO MESMO TEMPO', t3='Achou as duas? Você é GÊNIO',
   top=dict(bg=['#1c2f8a','#060b2a'], bgk='snow', obj='gift', col='#d62839', band='#ffd23f', item='star', ball='#ffc61a', glow='rgba(255,210,63,0.7)', tag='#d62839'),
   bot=dict(bg=['#8a4a1c','#1e0d04'], bgk='sala', obj='hat', col='#d62839', item='bauble', ball='#ff4d6d', glow='rgba(255,77,109,0.6)', tag='#1f9d55'),
   ball=[0, 1], answer=[1, 2], seeds=[53, 71], shuffle=630, slow=20, fast=9, snowAll=False),
 'neon': dict(t1='VOCÊ TEM 2 CÉREBROS?', t2='SIGA AS DUAS LUZES AO MESMO TEMPO', t3='Achou as duas? Você é GÊNIO',
   top=dict(bg=['#07021a','#22074a'], bgk='neon', grid='#2bf0ff', obj='neon', col='#2bf0ff', item='orb', ball='#ffe14a', glow='rgba(255,225,74,0.55)', tag='#0e7490'),
   bot=dict(bg=['#22074a','#07021a'], bgk='neon', grid='#ff2bd6', obj='neon', col='#ff2bd6', item='orb', ball='#7dff6a', glow='rgba(125,255,106,0.55)', tag='#a21caf'),
   ball=[2, 0], answer=[0, 1], seeds=[91, 13], shuffle=630, slow=19, fast=8),
 'copos': dict(t1='VOCÊ TEM 2 CÉREBROS?', t2='SIGA AS DUAS BOLINHAS AO MESMO TEMPO', t3='Achou as duas? Você é GÊNIO',
   top=dict(bg=['#1c2f8a','#060b2a'], col='#ff6b3d', kind='dots', ball='#ffd23f', glow='rgba(255,210,63,0.55)', tag='#ff6b3d'),
   bot=dict(bg=['#8a4a1c','#1e0d04'], col='#14b8a6', kind='zig', ball='#ff5fd2', glow='rgba(255,95,210,0.55)', tag='#14b8a6'),
   ball=[1, 2], answer=[2, 0], seeds=[11, 23], shuffle=630, slow=20, fast=9),
}
name, out = sys.argv[1], sys.argv[2]; os.makedirs(out, exist_ok=True)
cfg_d = VARS[name]; eng = cfg_d.pop('engine', 'engine'); aud = cfg_d.pop('audio', 'audio')
cfg = 'const CFG = ' + json.dumps(cfg_d, ensure_ascii=False) + ';'
open(f'{out}/{name}.html', 'w').write(open(f'{D}/{eng}.html').read().replace('/*CFG*/', cfg))
open(f'{out}/render.js', 'w').write(open(f'{D}/render_tpl.js').read().replace('__HTML__', f'{name}.html'))
open(f'{out}/audio.py', 'w').write(open(f'{D}/{aud}.py').read())
print('built', name)
