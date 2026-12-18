# Uso: python3 audio.py meta.json saida.wav  -- trilha da BATALHA DOS ELEMENTOS
import json, sys, wave, numpy as np
m = json.load(open(sys.argv[1])); FPS = 30; SR = 44100
N = int(m['total'] / FPS * SR) + SR; a = np.zeros(N); rng = np.random.default_rng(8)
def add(sig, t, g=1.0):
    i = max(0, int(t * SR)); j = min(N, i + len(sig)); a[i:j] += sig[:j - i] * g
def env(n, dec, att=0.002): t = np.arange(n) / SR; return np.minimum(1, t / att) * np.exp(-t / dec)
def sweep(f0, f1, d, dec, v):
    n = int(d * SR); t = np.arange(n) / SR; f = f0 * (f1 / f0) ** (t / d); return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, dec) * v
def noise(d, k, dec, v):
    n = int(d * SR); x = rng.standard_normal(n); x = x - np.convolve(x, np.ones(k) / k, 'same') if k < 0 else np.convolve(x, np.ones(abs(k)) / abs(k), 'same'); return x * env(n, dec) * v
end = m['end'] / FPS; win = m['win'] / FPS
# batida tensa: kick + chimbal, acelera quando as paredes fecham
t = 0.0; k = 0
while t < end:
    bpm = 118 if t < m["sh0"] / FPS else 118 + 30 * min(1, (t - m['sh0'] / FPS) / max(1, end - m['sh0'] / FPS))
    st = 60 / bpm / 2
    if k % 2 == 0: add(sweep(140, 45, 0.25, 0.09, 0.5), t)
    add(noise(0.05, 1, 0.012, 0.05 if k % 2 else 0.03), t)
    if k % 8 == 4: add(noise(0.18, 3, 0.06, 0.18), t)
    t += st; k += 1
# drone que sobe
n = int(end * SR); tt = np.arange(n) / SR; fr = 55 * (1 + tt / end); a[:n] += np.sin(2 * np.pi * np.cumsum(fr) / SR) * 0.06 * np.minimum(1, tt / 2)
# conversoes: agua=bloop, planta=pluck, fogo=fwoosh
for f, ty, c in m['ev']:
    T = f / FPS + rng.random() * 0.01; g = min(1.0, 0.6 + 0.2 * c) * 0.6
    if ty == 0: add(sweep(500, 1300, 0.09, 0.04, 0.28 * g), T)
    elif ty == 1: add(sweep(900, 700, 0.08, 0.025, 0.25 * g), T); add(sweep(1800, 1400, 0.05, 0.015, 0.1 * g), T)
    else: add(noise(0.14, 2, 0.05, 0.35 * g), T); add(sweep(300, 120, 0.1, 0.04, 0.15 * g), T)
# vitoria: impacto + fanfarra
add(sweep(120, 40, 0.6, 0.25, 0.8), win); add(noise(1.2, 2, 0.35, 0.25), win)
for i, fq in enumerate([523.3, 659.3, 784.0, 1046.5, 1318.5]):
    nn = int(1.0 * SR); tt = np.arange(nn) / SR; add((np.sin(2 * np.pi * fq * tt) + 0.4 * np.sin(4 * np.pi * fq * tt)) * np.exp(-tt / 0.4) * 0.2, win + 0.1 + 0.09 * i)
a = a / np.max(np.abs(a)) * 0.89
with wave.open(sys.argv[2], 'wb') as fw:
    fw.setnchannels(1); fw.setsampwidth(2); fw.setframerate(SR); fw.writeframes((a * 32767).astype(np.int16).tobytes())
