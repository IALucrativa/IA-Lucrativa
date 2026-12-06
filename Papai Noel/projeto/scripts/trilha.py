"""Trilha original do vídeo: caixinha de música + guizos de trenó + 'plim' nas trocas de cena.
Tudo sintetizado aqui (sem música de ninguém). Uso: python3 scripts/trilha.py public/trilha.wav [trocas em segundos, ex.: 4,13,19,22]"""
import sys, wave
import numpy as np

SR = 48000
DUR = float(sys.argv[3]) if len(sys.argv) > 3 else 25.0
n = int(SR * DUR)
mix = np.zeros(n)
rng = np.random.default_rng(3)

def nota(freq, t0, dur=1.2, vol=0.22):
    i0 = int(t0 * SR); m = min(int(dur * SR), n - i0)
    if m <= 0: return
    t = np.arange(m) / SR
    env = np.exp(-t * 3.2) * np.minimum(1, t * 400)
    som = np.sin(2*np.pi*freq*t) + 0.35*np.sin(2*np.pi*freq*2*t) + 0.12*np.sin(2*np.pi*freq*3.01*t)
    mix[i0:i0+m] += vol * env * som

def guizo(t0, vol=0.05):
    i0 = int(t0 * SR); m = min(int(0.18 * SR), n - i0)
    if m <= 0: return
    t = np.arange(m) / SR
    ruido = rng.standard_normal(m)
    ruido = np.diff(np.concatenate([[0], ruido]))  # mais agudo
    mix[i0:i0+m] += vol * ruido * np.exp(-t * 30)

# melodia original em Dó maior, 104 bpm, colcheias
bpm = 104; c = 60 / bpm / 2
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
frase = [72, 76, 79, 76, 77, 74, 71, 74, 72, 76, 79, 84, 83, 79, 77, 74,
         76, 79, 81, 79, 77, 76, 74, 72, 71, 74, 77, 76, 74, 71, 72, None]
baixo = [48, 55, 53, 55]  # Dó, Sol, Fá, Sol (um por compasso)
t = 0.0; k = 0
while t < DUR - 1.5:
    m = frase[k % len(frase)]
    if m: nota(hz(m), t, vol=0.2)
    if k % 8 == 0: nota(hz(baixo[(k // 8) % 4]), t, dur=2.2, vol=0.16)
    if k % 2 == 0: guizo(t)
    k += 1; t += c
nota(hz(84), DUR - 1.4, dur=1.4, vol=0.25)  # acorde final
nota(hz(79), DUR - 1.4, dur=1.4, vol=0.18)
nota(hz(76), DUR - 1.4, dur=1.4, vol=0.18)
trocas = [float(x) for x in sys.argv[2].split(",")] if len(sys.argv) > 2 else [3.0, 12.0, 18.0, 21.0]
for s in trocas:  # 'plim' nas trocas de cena
    nota(hz(96), s, dur=0.8, vol=0.18); nota(hz(100), s + 0.06, dur=0.8, vol=0.14)

fade = int(0.8 * SR); mix[-fade:] *= np.linspace(1, 0, fade)
mix = mix / np.max(np.abs(mix)) * 0.8
st = np.stack([mix, mix], 1)
with wave.open(sys.argv[1], 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((st * 32767).astype('<i2').tobytes())
print('trilha ok', DUR, 's')
