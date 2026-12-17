# Uso: python3 audio.py meta.json saida.wav  -- trilha do VISCOSIDADE (splash/squelch/plop/thud/tap por nivel)
import json, sys, wave, numpy as np
m = json.load(open(sys.argv[1])); FPS = 30; SR = 44100
N = int(m['total'] / FPS * SR) + SR; a = np.zeros(N); rng = np.random.default_rng(5)
def add(sig, t, g=1.0):
    i = max(0, int(t * SR)); j = min(N, i + len(sig)); a[i:j] += sig[:j - i] * g
def env(n, att, dec): t = np.arange(n) / SR; return np.minimum(1, t / att) * np.exp(-t / dec)
def sweep(f0, f1, d, dec, v):
    n = int(d * SR); t = np.arange(n) / SR; f = f0 * (f1 / f0) ** (t / d); return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.002, dec) * v
def noise(d, k, dec, v):
    n = int(d * SR); x = np.convolve(rng.standard_normal(n), np.ones(k) / k, 'same'); return x * env(n, 0.003, dec) * v
def pluck(f, d, v):
    n = int(d * SR); t = np.arange(n) / SR; return sum(np.sin(2 * np.pi * f * h * t) / h ** 1.6 for h in (1, 2, 3, 4)) * np.exp(-t / 0.35) * v
# musica de fundo: arpejo dedilhado C G Am F, 105 bpm
beat = 60 / 105 / 2; chords = [[261.6, 329.6, 392.0], [196.0, 246.9, 293.7], [220.0, 261.6, 329.6], [174.6, 220.0, 261.6]]
t = 0.0; k = 0; end = m['total'] / FPS - 0.3
while t < end:
    c = chords[(k // 8) % 4]; add(pluck(c[[0, 1, 2, 1][k % 4]] * 2, 0.6, 0.045), t)
    if k % 8 == 0: add(pluck(c[0] / 2, 1.6, 0.06), t)
    t += beat; k += 1
for L in m['levels']: add(noise(0.35, 40, 0.12, 0.05) * np.sin(np.linspace(0, np.pi, int(0.35 * SR))), L / FPS - 0.1); add(sweep(700, 1400, 0.18, 0.08, 0.12), L / FPS)
for f, v, it in m['impacts']:
    T = f / FPS; heavy = it in ('patty', 'bunB', 'bunT')
    if v == 0:      # splash liquido
        add(noise(0.5, 6, 0.12, 0.25), T); add(noise(0.4, 30, 0.18, 0.2), T)
        for j in range(5): add(sweep(500 + 300 * rng.random(), 1500 + 900 * rng.random(), 0.07, 0.03, 0.07), T + 0.05 + 0.07 * j)
    elif v == 0.25: # squelch gosmento
        add(sweep(420, 110, 0.32, 0.14, 0.32), T); add(noise(0.3, 18, 0.09, 0.16), T)
    elif v == 0.5:  # plop
        add(sweep(330, 120, 0.2, 0.09, 0.35), T); add(noise(0.12, 25, 0.04, 0.1), T)
    elif v == 0.75: # thud
        add(sweep(180 if heavy else 240, 70, 0.16, 0.06, 0.45), T); add(noise(0.05, 10, 0.015, 0.12), T)
    else:           # tap limpinho
        add(sweep(260 if heavy else 520, 120, 0.12, 0.04, 0.4), T); add(noise(0.03, 3, 0.008, 0.18), T)
for i, f in enumerate([784.0, 987.8, 1174.7, 1568.0]): add(pluck(f, 0.9, 0.16), m['flag'] / FPS + 0.08 * i)   # brilho 100%
for i, f in enumerate([523.3, 659.3, 784.0, 1046.5]): add(pluck(f, 1.2, 0.14), m['end'] / FPS + 0.1 * i)    # final
a = a / np.max(np.abs(a)) * 0.89
with wave.open(sys.argv[2], 'wb') as fw:
    fw.setnchannels(1); fw.setsampwidth(2); fw.setframerate(SR); fw.writeframes((a * 32767).astype(np.int16).tobytes())
