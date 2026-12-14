# Uso: python3 audio.py meta.json saida.wav  -- trilha do "conte os dois"
import json, sys, wave, numpy as np
m = json.load(open(sys.argv[1])); FPS = 30; SR = 44100
N = int(m['total'] / FPS * SR) + SR; a = np.zeros(N); rng = np.random.default_rng(5)
def add(sig, t):
    i = max(0, int(t * SR)); j = min(N, i + len(sig)); a[i:j] += sig[:j - i]
def tone(f, d, v, dec=0.15):
    n = int(d * SR); t = np.arange(n) / SR; return np.sin(2 * np.pi * f * t) * np.exp(-t / dec) * v
lp = lambda x, k: np.convolve(x, np.ones(k) / k, 'same')
notes = [293.7, 370.0, 440.0, 587.3, 440.0, 370.0, 329.6, 415.3, 493.9, 659.3, 493.9, 415.3]
t = 0.0; k = 0
while t < m['rev'] / FPS:
    add(tone(notes[k % 12], 0.3, 0.045, 0.12) + tone(notes[k % 12] / 2, 0.3, 0.03, 0.2), t); t += 0.22; k += 1
for i in range(3): add(tone(880, 0.25, 0.25, 0.08), (m['intro'] + 30 * i) / FPS)
add(tone(1320, 0.4, 0.3, 0.15), m['sh0'] / FPS)
for s, d, dec in m['top']:   # passinho + pulo (igual pra ovelha branca e preta)
    n = int(0.25 * SR); tt = np.arange(n) / SR; add(np.sin(2 * np.pi * (300 + 500 * tt / 0.25) * tt) * np.exp(-tt / 0.1) * 0.08, (s + d * 0.38) / FPS)
for s, d, dec in m['bot']:   # splash na saida e na entrada (igual pra peixe e bota)
    for ph in (0.0, 1.0):
        n = int(0.3 * SR); tt = np.arange(n) / SR; add(lp(rng.standard_normal(n), 4) * np.exp(-tt / 0.06) * 0.15, (s + d * ph) / FPS)
for i in range(int((m['q1'] - m['q0']) / FPS)): add(tone(1000 if i < 4 else 1400, 0.08, 0.2, 0.03), m['q0'] / FPS + i)
for i, f in enumerate([523.3, 659.3, 784.0, 1046.5]): add(tone(f, 0.6, 0.22, 0.3), m['rev'] / FPS + 0.1 * i)
a = a / np.max(np.abs(a)) * 0.89
with wave.open(sys.argv[2], 'wb') as fw:
    fw.setnchannels(1); fw.setsampwidth(2); fw.setframerate(SR); fw.writeframes((a * 32767).astype(np.int16).tobytes())
