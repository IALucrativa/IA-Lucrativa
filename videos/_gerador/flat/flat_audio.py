# Uso: python3 audio.py meta.json saida.wav  -- som do estilo flat (empurra, cai, quebra)
import json, sys, wave, numpy as np
meta = json.load(open(sys.argv[1])); FPS = 30; SR = 44100; th = meta['theme']; FALL = meta['fall']
N = int(meta['total'] / FPS * SR) + SR; a = np.zeros(N); rng = np.random.default_rng(7)
def add(sig, t):
    i = max(0, int(t * SR)); j = min(N, i + len(sig)); a[i:j] += sig[:j - i]
lp = lambda x, k: np.convolve(x, np.ones(k) / k, 'same')
tt = np.arange(N) / SR
a += np.sin(2 * np.pi * 100 * tt) * 0.006 + np.sin(2 * np.pi * 200 * tt) * 0.003   # zumbido da lampada
if th == 'celular':   # synth baixinho de fundo (anos 80)
    a += np.sign(np.sin(2 * np.pi * 55 * tt)) * 0.012 * (0.6 + 0.4 * np.sin(2 * np.pi * 2 * tt)) + np.sin(2 * np.pi * 110 * tt * (1 + 0.003 * np.sin(2 * np.pi * 5 * tt))) * 0.02
for r in meta['rounds']:
    t0, tp, tc = r['start'] / FPS, (r['start'] + r['push']) / FPS, r['contact'] / FPS
    n = int((tp - t0) * SR); t = np.arange(n) / SR   # arrastando na mesa
    add(lp(rng.standard_normal(n), 12) * 0.05 * (0.6 + 0.4 * np.sin(2 * np.pi * 9 * t)), t0)
    n = int((tc - tp) * SR); t = np.arange(n) / SR; p = t / max(t[-1], 1e-3)   # vento da queda
    add((lp(rng.standard_normal(n), 6) - lp(rng.standard_normal(n), 40)) * 0.10 * p ** 2, tp)
    n = int(0.8 * SR); t = np.arange(n) / SR
    if th == 'ovo':
        add(lp(rng.standard_normal(n), 25) * np.exp(-t / 0.06) * 0.9 + np.sin(2 * np.pi * (180 * np.exp(-t * 20) + 60) * t) * np.exp(-t / 0.05) * 0.6, tc)
        for _ in range(6):
            m = int(0.03 * SR); tm = np.arange(m) / SR; add(rng.standard_normal(m) * np.exp(-tm / 0.006) * 0.25, tc + rng.uniform(0.0, 0.12))
    elif th == 'melancia':
        add(np.sin(2 * np.pi * (90 * np.exp(-t * 10) + 40) * t) * np.exp(-t / 0.15) * 1.0 + lp(rng.standard_normal(n), 8) * np.exp(-t / 0.09) * 0.8, tc)
        for _ in range(10):
            m = int(0.04 * SR); tm = np.arange(m) / SR; add(lp(rng.standard_normal(m), 15) * np.exp(-tm / 0.01) * 0.3, tc + rng.uniform(0.1, 0.5))
    elif th == 'celular':
        add(np.sin(2 * np.pi * (300 * np.exp(-t * 25) + 120) * t) * np.exp(-t / 0.05) * 0.7 + lp(rng.standard_normal(n), 2) * np.exp(-t / 0.03) * 0.6, tc)
        for _ in range(14):
            m2 = int(0.05 * SR); tm = np.arange(m2) / SR; add(np.sin(2 * np.pi * rng.uniform(2500, 6000) * tm) * np.exp(-tm / 0.012) * 0.1, tc + 0.02 + rng.uniform(0, 0.35))
        m2 = int(0.4 * SR); tm = np.arange(m2) / SR; add(np.sign(np.sin(2 * np.pi * 220 * tm)) * (np.sin(2 * np.pi * 14 * tm) > 0) * np.exp(-tm / 0.2) * 0.05, tc + 0.15)
    elif th == 'bolo':
        add(np.sin(2 * np.pi * (110 * np.exp(-t * 12) + 45) * t) * np.exp(-t / 0.12) * 0.9 + lp(rng.standard_normal(n), 30) * np.exp(-t / 0.08) * 0.8, tc)
        m = int(0.35 * SR); tm = np.arange(m) / SR; add(np.sin(2 * np.pi * 900 * tm) * np.exp(-tm / 0.09) * 0.12, tc + 0.05)   # prato
    else:  # ceramica
        add(np.sin(2 * np.pi * (140 * np.exp(-t * 15) + 55) * t) * np.exp(-t / 0.1) * 0.8 + lp(rng.standard_normal(n), 2) * np.exp(-t / 0.04) * 0.7, tc)
        for _ in range(18):
            m = int(0.06 * SR); tm = np.arange(m) / SR; add(np.sin(2 * np.pi * rng.uniform(1500, 4500) * tm) * np.exp(-tm / 0.015) * 0.12, tc + 0.03 + rng.uniform(0, 0.45))
a = a / np.max(np.abs(a)) * 0.89
with wave.open(sys.argv[2], 'wb') as fw:
    fw.setnchannels(1); fw.setsampwidth(2); fw.setframerate(SR); fw.writeframes((a * 32767).astype(np.int16).tobytes())
