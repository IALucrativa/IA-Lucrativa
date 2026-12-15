# Uso: python3 audio.py meta.json saida.wav  -- trilha do cerebro dividido
import json, sys, wave, numpy as np
m = json.load(open(sys.argv[1])); FPS = 30; SR = 44100
N = int(m['total'] / FPS * SR) + SR; a = np.zeros(N); rng = np.random.default_rng(3)
def add(sig, t):
    i = max(0, int(t * SR)); j = min(N, i + len(sig)); a[i:j] += sig[:j - i]
def tone(f, d, v, dec=0.15):
    n = int(d * SR); t = np.arange(n) / SR; return np.sin(2 * np.pi * f * t) * np.exp(-t / dec) * v
lp = lambda x, k: np.convolve(x, np.ones(k) / k, 'same')
# musiquinha de fundo (arpejo suave, acelera no embaralhar)
notes = [261.6, 329.6, 392.0, 523.3, 392.0, 329.6, 293.7, 349.2, 440.0, 587.3, 440.0, 349.2]
t = 0.0; k = 0; end = m['rev'] / FPS
while t < end:
    sp = 0.25 if t < m['sh0'] / FPS else 0.18
    add(tone(notes[k % 12], 0.3, 0.05, 0.12) + tone(notes[k % 12] / 2, 0.3, 0.03, 0.2), t); t += sp; k += 1
for i in range(3): add(tone(880, 0.25, 0.25, 0.08), (m['intro'] + 30 * i) / FPS)          # 3, 2, 1
add(tone(1320, 0.4, 0.3, 0.15), m['sh0'] / FPS)                                           # VAI
for s, d, h in m['swaps']:                                                                # whoosh de cada troca
    n = int(d / FPS * SR); tt = np.arange(n) / SR; env = np.sin(np.pi * tt / tt[-1]) ** 2
    add((lp(rng.standard_normal(n), 6 if h == 0 else 14)) * env * 0.12, s / FPS)
for i in range(int((m['q1'] - m['q0']) / FPS)): add(tone(1000 if i < 4 else 1400, 0.08, 0.2, 0.03), m['q0'] / FPS + i)   # tic-tac
for i, f in enumerate([523.3, 659.3, 784.0, 1046.5]): add(tone(f, 0.6, 0.22, 0.3), m['rev'] / FPS + 0.1 * i)              # ta-da
a = a / np.max(np.abs(a)) * 0.89
with wave.open(sys.argv[2], 'wb') as fw:
    fw.setnchannels(1); fw.setsampwidth(2); fw.setframerate(SR); fw.writeframes((a * 32767).astype(np.int16).tobytes())
