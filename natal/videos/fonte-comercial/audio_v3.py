"""Monta o áudio do comercial e a linha do tempo.

Para cada fala: se existir falas/<id>.mp3 (ou .wav) — gerado no ElevenLabs — usa esse arquivo.
Senão, gera uma voz provisória (Kokoro) só para a montagem.
Uso: python3 audio_v3.py
"""
import os, re, sys, json, subprocess
import numpy as np, soundfile as sf
HERE = os.path.dirname(os.path.abspath(__file__))
SR, FPS = 44100, 30

N, M = 'noel', 'mae'
FALAS = [
    # id, quem, texto (o mesmo do roteiro ElevenLabs), legenda, pausa depois
    ('01_noel_psiu', N, '[whispers] Psiu... mamãe! [whispers] Não deixa o João ouvir, tá?',
     'PSIU… MAMÃE! 🤫 NÃO DEIXA O JOÃO OUVIR, TÁ?', .35),
    ('02_noel_surpresa', N, '[softly] Eu preparei uma surpresa pra ele. Vou chamar ele pelo nome... dizer que eu sei que ele tem cinco aninhos... [chuckles] e que ele me pediu um caminhão de bombeiro!',
     'EU PREPAREI UMA SURPRESA PRA ELE. VOU CHAMAR ELE PELO NOME… DIZER QUE EU SEI QUE ELE TEM 5 ANINHOS… E QUE ELE ME PEDIU UM CAMINHÃO DE BOMBEIRO! 🚒', .4),
    ('03_mae_imagina', M, '[softly] Imagina o rostinho do seu filho quando o Papai Noel falar o nome dele... [emotional] Ele vai olhar pra você e dizer: "Mãe... ele me conhece!"',
     'IMAGINA O ROSTINHO DO SEU FILHO QUANDO O PAPAI NOEL FALAR O NOME DELE… ELE VAI OLHAR PRA VOCÊ E DIZER: "MÃE… ELE ME CONHECE!" 🥹', .35),
    ('04_mae_oferta', M, 'E é muito simples. Por só quatro e noventa, você manda o nome, a idade, a foto e o presente que ele pediu.',
     'E É MUITO SIMPLES. POR SÓ R$ 4,90, VOCÊ MANDA O NOME, A IDADE, A FOTO E O PRESENTE QUE ELE PEDIU.', .2),
    ('05_mae_entrega', M, 'Aí chega no seu WhatsApp o vídeo do Papai Noel, e ainda o certificado oficial de bom comportamento, pra imprimir.',
     'AÍ CHEGA NO SEU WHATSAPP O VÍDEO DO PAPAI NOEL, E AINDA O CERTIFICADO OFICIAL DE BOM COMPORTAMENTO PRA IMPRIMIR.', .2),
    ('06_mae_previa', M, 'E você vê uma prévia grátis, antes de pagar.',
     'E VOCÊ VÊ UMA PRÉVIA GRÁTIS ANTES DE PAGAR.', .4),
    ('07_mae_fase', M, '[softly] Essa fase passa rápido. Um dia ele para de acreditar... [emotional] mas desse Natal, ele nunca vai esquecer.',
     'ESSA FASE PASSA RÁPIDO. UM DIA ELE PARA DE ACREDITAR… MAS DESSE NATAL, ELE NUNCA VAI ESQUECER.', .45),
    ('08_noel_cta', N, '[warmly] Clica aqui embaixo, mamãe. Eu tô esperando a fotinho do seu pequeno... [playfully] mas corre, que a minha lista fecha antes do Natal!',
     'CLICA AQUI EMBAIXO, MAMÃE. EU TÔ ESPERANDO A FOTINHO DO SEU PEQUENO… MAS CORRE, QUE A MINHA LISTA FECHA ANTES DO NATAL!', .2),
    ('09_noel_ho', N, '[laughs] Ho, ho, ho!', 'HO HO HO!', 1.4),
]
# palavras que disparam animações (o tempo é estimado pela posição no texto)
GATILHOS = {'02_noel_surpresa': {'w_nome': 'pelo nome', 'w_idade': 'cinco aninhos', 'w_presente': 'caminhão'},
            '03_mae_imagina': {'w_conhece': 'Mãe... ele'},
            '04_mae_oferta': {'w_preco': 'quatro', 'w_nome2': 'o nome', 'w_idade2': 'a idade', 'w_foto': 'a foto', 'w_pres2': 'o presente'},
            '05_mae_entrega': {'w_wpp': 'WhatsApp', 'w_cert': 'certificado'},
            '07_mae_fase': {'w_natal': 'mas desse'},
            '08_noel_cta': {'w_corre': 'mas corre'}}


def clean(t):  # remove tags [..] e aspas para a voz provisória
    return re.sub(r'\s+', ' ', re.sub(r'\[[^\]]*\]', '', t).replace('"', '')).strip()


def load(path):
    out = path + '.tmp.wav'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', path, '-ac', '1', '-ar', str(SR), out], check=True)
    x, _ = sf.read(out); os.remove(out); return x.astype(np.float32)


def placeholder(fid, who, text):
    sys.path.insert(0, HERE)
    from ktts import say
    x = say(clean(text), 'pm_santa' if who == N else 'pf_dora', speed=.92 if who == N else 1.03)
    x = np.interp(np.arange(0, len(x) * SR / 24000) * 24000 / SR, np.arange(len(x)), x).astype(np.float32)
    if who == N:  # mais grave e quente
        sf.write('tmp.wav', x, SR)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'tmp.wav', '-af',
                        f'asetrate={SR}*0.9,aresample={SR},atempo=1/0.9,equalizer=f=140:t=q:w=1:g=3', 'tmp2.wav'], check=True)
        x, _ = sf.read('tmp2.wav'); os.remove('tmp.wav'); os.remove('tmp2.wav')
    if fid.startswith('01'):  # "sussurro" aproximado: mais baixo e com menos graves
        sf.write('tmp.wav', x, SR)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'tmp.wav', '-af', 'highpass=f=300,volume=0.7', 'tmp2.wav'], check=True)
        x, _ = sf.read('tmp2.wav'); os.remove('tmp.wav'); os.remove('tmp2.wav')
    return x.astype(np.float32)


def trim(x, thr=.012):
    i = np.where(np.abs(x) > thr)[0]
    return x[max(0, i[0] - 800): i[-1] + 2000] if len(i) else x


def loud(x, target=.12):  # normaliza por RMS da parte falada
    v = x[np.abs(x) > .02]; r = np.sqrt(np.mean(v ** 2)) if len(v) else .1
    y = x * (target / r); return np.clip(y, -.98, .98)


rng = np.random.default_rng(7)


def bell(freq, dur, amp=.2):
    t = np.arange(int(SR * dur)) / SR
    return (amp * np.exp(-t * 3) * (np.sin(2 * np.pi * freq * t) + .4 * np.sin(2 * np.pi * freq * 2.01 * t) * np.exp(-t * 6))
            * np.minimum(1, t / .004)).astype(np.float32)


def ding(f):
    return bell(f, .7, .2) + bell(f * 1.5, .7, .1)


def whoosh(d=.45):
    n = int(SR * d); w = np.convolve(rng.standard_normal(n), np.ones(40) / 40, 'same')
    return (w * np.sin(np.linspace(0, np.pi, n)) ** 2 * 1.2).astype(np.float32)


def scratch(d):  # caneta riscando papel
    n = int(SR * d); w = np.diff(np.concatenate([[0], rng.standard_normal(n)]))
    env = np.abs(np.sin(np.linspace(0, d * 9 * np.pi, n))) ** 3 * (.5 + .5 * rng.random(n) ** 4)
    return (w * env * .08).astype(np.float32)


def fire(d):  # lareira: ruído marrom + estalos
    n = int(SR * d); b = np.cumsum(rng.standard_normal(n)); b -= np.convolve(b, np.ones(2000) / 2000, 'same')
    b = b / (np.abs(b).max() + 1e-9) * .05
    for _ in range(int(d * 7)):
        s = rng.integers(0, n - 800); b[s:s + 800] += rng.standard_normal(800) * np.exp(-np.arange(800) / 90) * rng.uniform(.05, .2)
    return b.astype(np.float32)


def musica(total):
    """Caixinha de música suave (Jingle Bells lento, domínio público) + pad."""
    Nn = {'C5': 523.25, 'D5': 587.33, 'E5': 659.25, 'F5': 698.46, 'G5': 783.99, 'C4': 261.63, 'F4': 349.23, 'G4': 392.0, 'A4': 440.0}
    q = .52
    mel = [('E5', 1), ('E5', 1), ('E5', 2), ('E5', 1), ('E5', 1), ('E5', 2), ('E5', 1), ('G5', 1), ('C5', 1.5), ('D5', .5), ('E5', 4),
           ('F5', 1), ('F5', 1), ('F5', 1.5), ('F5', .5), ('F5', 1), ('E5', 1), ('E5', 1), ('E5', 1), ('E5', 1), ('D5', 1), ('D5', 1), ('E5', 1), ('D5', 2), ('G5', 2)]
    out = np.zeros(int(SR * (total + 3)), np.float32); t = .2
    while t < total:
        for n, d in mel:
            s = int(t * SR)
            if s >= len(out): break
            b = bell(Nn[n] * 2, 1.4, .07) + bell(Nn[n], 1.4, .05)
            e = min(len(out), s + len(b)); out[s:e] += b[:e - s]; t += d * q
    tt = np.arange(len(out)) / SR  # pad de acordes
    for f in (Nn['C4'], Nn['G4'], Nn['E5'] / 2):
        out += (.018 * np.sin(2 * np.pi * f * tt) * (.6 + .4 * np.sin(tt * .5))).astype(np.float32)
    out = out[:int(SR * total)]
    f = int(SR * 1.5); out[-f:] *= np.linspace(1, 0, f); out[:int(SR * .5)] *= np.linspace(0, 1, int(SR * .5))
    return out


def main():
    os.chdir(HERE); os.makedirs('falas', exist_ok=True)
    t = .45; segs = []; partes = [np.zeros(int(SR * t), np.float32)]; usados = []
    for fid, who, txt, leg, pausa in FALAS:
        src = next((f'falas/{fid}.{e}' for e in ('mp3', 'wav', 'm4a') if os.path.exists(f'falas/{fid}.{e}')), None)
        x = load(src) if src else placeholder(fid, who, txt)
        usados.append(src or 'provisória')
        x = loud(trim(x), .10 if fid.startswith('01') else .12)
        d = len(x) / SR
        seg = {'id': fid, 'who': who, 'start': round(t, 3), 'end': round(t + d, 3), 'text': leg}
        plain = clean(txt)
        for k, w in GATILHOS.get(fid, {}).items():
            pos = plain.find(w); seg[k] = round(t + d * max(0, pos) / len(plain), 3)
        segs.append(seg); partes += [x, np.zeros(int(SR * pausa), np.float32)]
        t += d + pausa
        print(f'{seg["start"]:6.2f}-{seg["end"]:6.2f}  {fid:18} [{usados[-1]}]')
    voz = np.concatenate(partes); total = len(voz) / SR
    S = {s['id'][:2]: s for s in segs}

    amb = np.zeros_like(voz)
    def put(sig, at, g=1.):
        s = max(0, int(at * SR)); e = min(len(amb), s + len(sig)); amb[s:e] += sig[:e - s] * g
    put(fire(S['03']['end'] + 1), 0, 1.)                            # lareira nas cenas do Noel
    put(fire(total - S['08']['start'] + 1), S['08']['start'] - .5, .8)
    for k in ('w_nome', 'w_idade', 'w_presente'): put(scratch(1.1), S['02'][k] - .05, 1.)
    put(whoosh(), S['03']['start'] - .35, .5); put(whoosh(), S['04']['start'] - .3, .6)
    for k, f in (('w_nome2', 1046.5), ('w_idade2', 1174.7), ('w_foto', 1318.5), ('w_pres2', 1396.9)): put(ding(f), S['04'][k], .5)
    put(ding(1568), S['05']['w_wpp'], .5); put(ding(1760), S['05']['w_cert'], .5); put(ding(2093), S['06']['start'] + .2, .5)
    put(whoosh(.6), S['08']['start'] - .4, .6)

    mus = musica(total)
    env = np.convolve((np.abs(voz) > .03).astype(np.float32), np.ones(int(SR * .25)) / (SR * .25), 'same')
    mix = voz + mus * (.55 - .3 * np.clip(env * 4, 0, 1)) + amb
    mix = mix / max(1, np.abs(mix).max() / .95)
    sf.write('audio.wav', mix, SR)
    json.dump({'duration': round(total, 3), 'fps': FPS, 'segs': segs}, open('timeline.json', 'w'), ensure_ascii=False, indent=1)
    print('total', round(total, 2), 's |', sum(u != 'provisória' for u in usados), 'falas do ElevenLabs,', usados.count('provisória'), 'provisórias')


if __name__ == '__main__':
    main()
