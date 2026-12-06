"""Gera o vídeo de fundo (cenas com movimento de câmera 2.5D) sincronizado com timeline.json.
Uso: python3 bg.py            -> bg.mp4
     python3 bg.py 3.2 10.5   -> quadros de teste test_bg_<t>.jpg
"""
import os, sys, json, math, subprocess
import numpy as np, cv2
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); os.chdir(HERE)
W, H = 720, 1280
TL = json.load(open('timeline.json')); FPS = TL['fps']; DUR = TL['duration']
S = {s['id'][:2]: s for s in TL['segs']}

# ---------- profundidade ----------
_depth = None
def depth_of(name):
    cache = f'depth_{name}.npy'
    if os.path.exists(cache): return np.load(cache)
    global _depth
    if _depth is None:
        from transformers import pipeline
        _depth = pipeline('depth-estimation', model='depth-anything/Depth-Anything-V2-Small-hf', device='cpu')
    d = np.array(_depth(Image.open(f'sc_{name}.png').convert('RGB'))['predicted_depth'], dtype=np.float32)
    d = np.squeeze(d); d = cv2.resize(d, (W, H), interpolation=cv2.INTER_CUBIC)
    d = (d - np.percentile(d, 2)) / (np.percentile(d, 98) - np.percentile(d, 2) + 1e-6)
    d = cv2.GaussianBlur(np.clip(d, 0, 1), (0, 0), 6)
    np.save(cache, d); return d

IMG, DEP = {}, {}
def scene(name):
    if name not in IMG:
        IMG[name] = cv2.cvtColor(np.array(Image.open(f'sc_{name}.png').convert('RGB').resize((W, H), Image.LANCZOS)), cv2.COLOR_RGB2BGR).astype(np.float32)
        DEP[name] = depth_of(name)
    return IMG[name], DEP[name]

YY, XX = np.mgrid[0:H, 0:W].astype(np.float32)

def warp(name, zoom, px, py, dolly, cx=W / 2, cy=H * .42, rot=0.):
    """zoom: escala geral; px,py: deslocamento (px) aplicado proporcional à profundidade; dolly: zoom extra nos planos próximos."""
    img, d = scene(name)
    s = zoom * (1 + dolly * d)
    c, sn = math.cos(rot), math.sin(rot)
    dx, dy = XX - cx, YY - cy
    rx, ry = (c * dx + sn * dy), (-sn * dx + c * dy)
    mx = cx + rx / s - px * (d - .5)
    my = cy + ry / s - py * (d - .5)
    return cv2.remap(img, mx, my, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)

ease = lambda x: 1 - (1 - min(1, max(0, x))) ** 3
def smooth(x): x = min(1, max(0, x)); return x * x * (3 - 2 * x)

# ---------- cenas (início, fim, função de câmera, desfoque) ----------
def cenas():
    b = []
    t02, t03, t04, t07, t08, t09 = S['02']['start'] - .2, S['03']['start'] - .25, S['04']['start'] - .25, S['07']['start'] - .25, S['08']['start'] - .35, S['09']['start'] - .1
    tc = S['03']['w_conhece'] - .7
    b.append(('psiu', 0, t02, lambda u, T: dict(zoom=1.0 + .05 * u, px=14 * u, py=6 * u, dolly=.06 * u), 0))
    b.append(('livro', t02, t03, lambda u, T: dict(zoom=1.02 + .07 * u, px=-10 * u, py=-14 * u, dolly=.03 * u, rot=.012 * u, cy=H * .5), 0))
    b.append(('lendo', t03, tc, lambda u, T: dict(zoom=1.0 + .06 * u, px=-18 * u, py=0, dolly=.05 * u), 0))
    b.append(('sala', tc, t04, lambda u, T: dict(zoom=1.02 + .03 * u, px=16 * u, py=0, dolly=.03 * u, cy=H * .5), 3))
    b.append(('sala', t04, t07, lambda u, T: dict(zoom=1.05 + .03 * u, px=16 + 10 * u, py=0, dolly=.03, cy=H * .5), 15))
    b.append(('santa', t07, t08, lambda u, T: dict(zoom=1.0 + .09 * smooth(u), px=10 * u, py=8 * u, dolly=.07 * u, cy=H * .36), 0))
    b.append(('santa', t08, t09, lambda u, T: dict(zoom=1.09 + .02 * u, px=10, py=8, dolly=.07, cy=H * .36), 16))
    b.append(('risada', t09, DUR + 1, lambda u, T: dict(zoom=1.04 + .03 * u + .012 * abs(math.sin(T * 9)) * (1 - u), px=0, py=-6 * abs(math.sin(T * 9)) * (1 - u), dolly=.04, cy=H * .38), 0))
    return b
CENAS = cenas()

def render_scene(i, t):
    name, t0, t1, cam, blur = CENAS[i]
    u = (t - t0) / max(.01, t1 - t0)
    f = warp(name, **cam(min(1, max(0, u)), t))
    # desfoque: entra suave na cena de oferta e sai no fim
    if blur:
        prev_blur = CENAS[i - 1][4] if i else 0
        k = smooth((t - t0) / .5) if prev_blur < blur else 1
        sig = prev_blur + (blur - prev_blur) * k
        if sig > .5: f = cv2.GaussianBlur(f, (0, 0), sig)
        f *= 1 - .28 * (sig / 16)
    return f

rng = np.random.default_rng(3)
VIG = None
def frame(t):
    global VIG
    idx = next(i for i, c in enumerate(CENAS) if c[1] <= t < c[2]) if t < CENAS[-1][2] else len(CENAS) - 1
    f = render_scene(idx, t)
    # transição: corte com dissolve rápido (0.3s)
    t0 = CENAS[idx][1]
    if idx > 0 and t - t0 < .3:
        a = smooth((t - t0) / .3); f = f * a + render_scene(idx - 1, t) * (1 - a)
    # luz de vela / lareira tremulando (calor variável)
    fl = 1 + .025 * math.sin(t * 13) + .018 * math.sin(t * 7.3 + 1) + .012 * math.sin(t * 23)
    f = f * np.array([1, 1.0 + .01 * math.sin(t * 5), 1.02], np.float32) * fl   # BGR: puxa para o quente
    # vinheta + grão de filme
    if VIG is None:
        r = np.sqrt(((XX - W / 2) / (W * .75)) ** 2 + ((YY - H * .45) / (H * .7)) ** 2)
        VIG = (1 - .45 * np.clip(r, 0, 1) ** 2)[..., None].astype(np.float32)
    f = f * VIG + rng.normal(0, 5.5, (H, W, 1)).astype(np.float32)
    # fade de entrada/saída
    f *= min(1, t / .35) * min(1, (DUR - t) / .6)
    return np.clip(f, 0, 255).astype(np.uint8)

if __name__ == '__main__':
    if len(sys.argv) > 1:
        for a in sys.argv[1:]: cv2.imwrite(f'test_bg_{a}.jpg', frame(float(a)))
    else:
        n = int(math.ceil(DUR * FPS))
        p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                              '-c:v', 'libx264', '-crf', '16', '-preset', 'medium', '-pix_fmt', 'yuv420p', 'bg.mp4'], stdin=subprocess.PIPE)
        for i in range(n):
            p.stdin.write(frame(i / FPS).tobytes())
            if i % 150 == 0: print(f'{i}/{n}', flush=True)
        p.stdin.close(); p.wait(); print('bg.mp4 ok')
