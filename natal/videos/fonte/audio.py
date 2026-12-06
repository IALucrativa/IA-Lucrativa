"""Gera a voz do Papai Noel, a música de fundo e os tempos das legendas.
Uso: python3 -I audio.py <inicio|final>
"""
import json, subprocess, sys, wave, os
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
os.chdir(HERE)
SR = 44100
FPS = 30
MODEL = 'pt_BR-cadu-medium.onnx'

ROTEIROS = {
    # (texto falado, legenda, pausa depois, marca de evento)
    'inicio': [
        ('Rô, rô, rô!', 'HO HO HO!', .35, 'ho'),
        ('Espera! Não passa esse vídeo!', 'ESPERA! NÃO PASSA ESSE VÍDEO!', .3, 'espera'),
        ('Mamãe, papai... aqui é o Papai Noel.', 'MAMÃE, PAPAI… AQUI É O PAPAI NOEL.', .3, 'noel'),
        ('Esse ano, eu vou chamar algumas crianças pelo nome.', 'ESSE ANO, EU VOU CHAMAR ALGUMAS CRIANÇAS PELO NOME.', .25, 'nome'),
        ('Eu já mandei o vídeo do João...', 'EU JÁ MANDEI O VÍDEO DO JOÃO…', .15, 'joao'),
        ('e ele quase não acreditou!', 'E ELE QUASE NÃO ACREDITOU! 😮', .35, 'acreditou'),
        ('Mas a minha lista fecha antes do Natal...', 'MAS A MINHA LISTA FECHA ANTES DO NATAL…', .2, 'lista'),
        ('e o nome do seu filho ainda não está nela.', 'E O NOME DO SEU FILHO AINDA NÃO ESTÁ NELA.', .9, 'falta'),
    ],
    'final': [
        ('Então, não deixa pra depois!', 'ENTÃO, NÃO DEIXA PRA DEPOIS!', .25, 'abre'),
        ('Por só quatro e noventa,', 'POR SÓ R$ 4,90,', .15, 'preco'),
        ('eu chamo seu filho pelo nome,', 'EU CHAMO SEU FILHO PELO NOME,', .1, 'c1'),
        ('falo a idade dele,', 'FALO A IDADE DELE,', .1, 'c1b'),
        ('e o presente que ele mais pediu!', 'E O PRESENTE QUE ELE MAIS PEDIU!', .2, 'c2'),
        ('Ainda vai um certificado de bom comportamento, pra imprimir.', 'AINDA VAI UM CERTIFICADO DE BOM COMPORTAMENTO PRA IMPRIMIR.', .15, 'c3'),
        ('E chega tudo no seu zap.', 'E CHEGA TUDO NO SEU WHATSAPP.', .2, 'c4'),
        ('Você vê uma prévia grátis, antes de pagar.', 'VOCÊ VÊ UMA PRÉVIA GRÁTIS ANTES DE PAGAR.', .2, 'previa'),
        ('Clica aqui embaixo... eu tô esperando!', 'CLICA AQUI EMBAIXO… EU TÔ ESPERANDO!', .3, 'cta'),
        ('Rô, rô, rô!', 'HO HO HO!', 1.2, 'ho'),
    ],
}


def tts(text, path):
    subprocess.run(['piper', '-m', MODEL, '--length_scale', '1.12', '--noise_scale', '0.6', '-f', path + '.raw.wav'],
                   input=text.encode(), check=True, capture_output=True)
    # voz mais grave e quente: desce o tom ~9% sem mudar a velocidade
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', path + '.raw.wav', '-af',
                    'aresample=44100,asetrate=44100*0.91,aresample=44100,atempo=1/0.91,'
                    'equalizer=f=150:t=q:w=1:g=3,equalizer=f=3500:t=q:w=1:g=2,'
                    'aecho=0.8:0.5:35:0.12,loudnorm=I=-16:TP=-1.5',
                    '-ac', '1', '-ar', str(SR), path], check=True)


def read(path):
    w = wave.open(path)
    x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
    return x


def trim(x, thr=0.01):
    idx = np.where(np.abs(x) > thr)[0]
    return x[max(0, idx[0] - 800): idx[-1] + 1600] if len(idx) else x


# ---------- música: Jingle Bells (domínio público, 1857) ----------
def bell(freq, dur, amp=0.25):
    t = np.arange(int(SR * dur)) / SR
    env = np.exp(-t * 3.2)
    tone = (np.sin(2 * np.pi * freq * t) + 0.45 * np.sin(2 * np.pi * freq * 2.01 * t) * np.exp(-t * 6)
            + 0.25 * np.sin(2 * np.pi * freq * 3.98 * t) * np.exp(-t * 9))
    att = np.minimum(1, t / 0.005)
    return amp * tone * env * att


def music(total):
    N = {'C4': 261.63, 'D4': 293.66, 'E4': 329.63, 'F4': 349.23, 'G4': 392.0, 'A4': 440.0, 'B4': 493.88,
         'C5': 523.25, 'D5': 587.33, 'E5': 659.25, 'F5': 698.46, 'G5': 783.99, 'G3': 196.0, 'C3': 130.81, 'F3': 174.61}
    q = 0.42  # semínima (~143 bpm)
    mel = [('E5', 1), ('E5', 1), ('E5', 2), ('E5', 1), ('E5', 1), ('E5', 2), ('E5', 1), ('G5', 1), ('C5', 1.5), ('D5', .5), ('E5', 4),
           ('F5', 1), ('F5', 1), ('F5', 1.5), ('F5', .5), ('F5', 1), ('E5', 1), ('E5', 1), ('E5', .5), ('E5', .5),
           ('E5', 1), ('D5', 1), ('D5', 1), ('E5', 1), ('D5', 2), ('G5', 2)]
    bass = ['C3', 'C3', 'C3', 'C3', 'C3', 'C3', 'C3', 'C3', 'F3', 'F3', 'C3', 'C3', 'G3', 'G3', 'C3', 'G3']
    out = np.zeros(int(SR * (total + 2)))
    t = 0.0
    while t < total:
        tt = t
        for n, d in mel:
            s = int(tt * SR)
            if s >= len(out): break
            b = bell(N[n], min(1.6, d * q + .5), .16)
            e = min(len(out), s + len(b)); out[s:e] += b[:e - s]
            tt += d * q
        for i, n in enumerate(bass):
            s = int((t + i * 2 * q) * SR)
            if s >= len(out): break
            b = bell(N[n], 2 * q + .3, .12)
            e = min(len(out), s + len(b)); out[s:e] += b[:e - s]
        # guizos (sininhos de trenó) em cada tempo
        rng = np.random.default_rng(1)
        for k in range(int((tt - t) / q)):
            s = int((t + k * q) * SR)
            n = int(SR * .18)
            if s + n >= len(out): break
            noise = rng.standard_normal(n)
            noise = np.diff(np.concatenate([[0], noise]))  # agudo
            env = np.exp(-np.arange(n) / SR * 28)
            out[s:s + n] += noise * env * (.05 if k % 2 == 0 else .03)
        t = tt
    out = out[:int(SR * total)]
    fade = int(SR * 1.2)
    out[-fade:] *= np.linspace(1, 0, fade)
    out[:int(SR * .3)] *= np.linspace(0, 1, int(SR * .3))
    return out / (np.abs(out).max() + 1e-9) * 0.5


def main(nome):
    os.makedirs(nome, exist_ok=True)
    partes, segs = [], []
    t = 0.35
    voz = [np.zeros(int(SR * t))]
    for i, (fala, leg, pausa, ev) in enumerate(ROTEIROS[nome]):
        p = f'{nome}/seg{i}.wav'
        tts(fala, p)
        x = trim(read(p))
        segs.append({'start': round(t, 3), 'end': round(t + len(x) / SR, 3), 'text': leg, 'ev': ev})
        voz += [x, np.zeros(int(SR * pausa))]
        t += len(x) / SR + pausa
    voz = np.concatenate(voz)
    total = len(voz) / SR + .4
    voz = np.concatenate([voz, np.zeros(int(SR * .4))])

    # envelope para a boca (1 valor por quadro)
    hop = SR // FPS
    env = [float(np.sqrt(np.mean(voz[i:i + hop] ** 2))) for i in range(0, len(voz), hop)]
    m = np.percentile([e for e in env if e > 0.005] or [1], 95)
    env = [round(min(1, e / m), 3) for e in env]

    mus = music(total)
    # "ducking": música abaixa enquanto o Noel fala
    duck = np.repeat(np.convolve(np.array(env) > .05, np.ones(9) / 9, 'same'), hop)[:len(mus)]
    duck = np.pad(duck, (0, len(mus) - len(duck)))
    mix = voz[:len(mus)] * 0.95 + mus * (0.55 - 0.38 * duck)
    mix = np.clip(mix / max(1, np.abs(mix).max() / 0.97), -1, 1)
    with wave.open(f'{nome}/audio.wav', 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((mix * 32767).astype(np.int16).tobytes())

    json.dump({'duration': round(total, 3), 'fps': FPS, 'segs': segs, 'env': env}, open(f'{nome}/timeline.json', 'w'),
              ensure_ascii=False)
    print(nome, 'duração', round(total, 2), 's;', len(segs), 'falas')
    for s in segs: print(f"  {s['start']:6.2f}-{s['end']:6.2f}  {s['text']}")


if __name__ == '__main__':
    main(sys.argv[1])
