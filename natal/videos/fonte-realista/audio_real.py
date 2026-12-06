"""Áudio do anúncio realista: Papai Noel (pm_santa) + mãe narradora (pf_dora) + música + efeitos."""
import sys, os, json, subprocess
import numpy as np, soundfile as sf
HERE = os.path.dirname(os.path.abspath(__file__)); os.chdir(HERE)
sys.path.insert(0, HERE); sys.path.insert(0, os.path.join(HERE, '..', 'vid'))
from ktts import say
from audio import music, bell  # mesma trilha "Jingle Bells" (domínio público) do vídeo anterior
os.chdir(HERE)

SR, FPS = 44100, 30
N, M = 'noel', 'mae'
ROTEIRO = [
    # quem, fala, legenda, pausa depois, evento
    (N, 'Rô, rô, rô!', 'HO HO HO!', .3, 'ho'),
    (N, 'Olá, João!', 'OLÁ, JOÃO!', .35, 'ola'),
    (N, 'Eu sei que você tem cinco anos...', 'EU SEI QUE VOCÊ TEM 5 ANOS…', .2, 'idade'),
    (N, 'e que você pediu um caminhão de bombeiro!', 'E QUE VOCÊ PEDIU UM CAMINHÃO DE BOMBEIRO! 🚒', .3, 'presente'),
    (N, 'Você está na minha lista dos bem-comportados!', 'VOCÊ ESTÁ NA MINHA LISTA DOS BEM-COMPORTADOS!', .45, 'lista'),
    (M, 'Por só quatro e noventa,', 'POR SÓ R$ 4,90,', .1, 'preco'),
    (M, 'seu filho ganha um vídeo personalizado, com o nome, a idade e a foto dele,', 'SEU FILHO GANHA UM VÍDEO PERSONALIZADO COM O NOME, A IDADE E A FOTO DELE,', .1, 'form'),
    (M, 'o certificado oficial de bom comportamento, pra imprimir,', 'O CERTIFICADO OFICIAL DE BOM COMPORTAMENTO PRA IMPRIMIR,', .1, 'cert'),
    (M, 'até aquele presente que ele tanto pediu,', 'ATÉ AQUELE PRESENTE QUE ELE TANTO PEDIU,', .05, 'gift'),
    (M, 'e chega tudo no seu zap.', 'E CHEGA TUDO NO SEU WHATSAPP.', .35, 'wpp'),
    (M, 'A maior alegria dele, é ouvir o Papai Noel chamando pelo nome.', 'A MAIOR ALEGRIA DELE É OUVIR O PAPAI NOEL CHAMANDO PELO NOME.', .25, 'alegria'),
    (M, 'Essa fase passa rápido... então clica aqui embaixo, e garanta o vídeo do seu filho.', 'ESSA FASE PASSA RÁPIDO… ENTÃO CLICA AQUI EMBAIXO E GARANTA O VÍDEO DO SEU FILHO.', .4, 'cta'),
    (N, 'Mas corre, que a minha lista fecha antes do Natal!', 'MAS CORRE, QUE A MINHA LISTA FECHA ANTES DO NATAL!', .2, 'corre'),
    (N, 'Rô, rô, rô!', 'HO HO HO!', 1.3, 'ho2'),
]


def to44(x, sr=24000):
    return np.interp(np.arange(0, len(x) * SR / sr) * sr / SR, np.arange(len(x)), x).astype(np.float32)


def noel_fx(x):
    sf.write('tmp_in.wav', x, SR)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'tmp_in.wav', '-af',
                    f'asetrate={SR}*0.9,aresample={SR},atempo=1/0.9,equalizer=f=140:t=q:w=1:g=3,aecho=0.8:0.4:28:0.1',
                    'tmp_out.wav'], check=True)
    y, _ = sf.read('tmp_out.wav'); return y.astype(np.float32)


def trim(x, thr=.01):
    i = np.where(np.abs(x) > thr)[0]
    return x[max(0, i[0] - 600): i[-1] + 1500] if len(i) else x


def norm(x, peak=.85):
    return x / (np.abs(x).max() + 1e-9) * peak


def ding(f=1318.5):
    a = bell(f, .6, .22); b = bell(f * 1.5, .6, .12); return a + b


def whoosh():
    n = int(SR * .35); t = np.arange(n) / SR
    w = np.random.default_rng(3).standard_normal(n)
    w = np.convolve(w, np.ones(30) / 30, 'same')
    return (w * np.sin(np.pi * t / t[-1]) ** 2 * .5).astype(np.float32)


def main():
    t = .3; segs = []; voz = [np.zeros(int(SR * t), np.float32)]
    for i, (who, fala, leg, pausa, ev) in enumerate(ROTEIRO):
        x = to44(say(fala, 'pm_santa' if who == N else 'pf_dora', speed=.95 if who == N else 1.05))
        if who == N: x = noel_fx(x)
        x = norm(trim(x), .8 if who == N else .75)
        segs.append({'who': who, 'start': round(t, 3), 'end': round(t + len(x) / SR, 3), 'text': leg, 'ev': ev})
        voz += [x, np.zeros(int(SR * pausa), np.float32)]
        t += len(x) / SR + pausa
        print(f'{segs[-1]["start"]:6.2f}-{segs[-1]["end"]:6.2f} {who:4} {leg}', flush=True)
    voz = np.concatenate(voz); total = len(voz) / SR + .2
    voz = np.pad(voz, (0, int(SR * total) - len(voz)))

    # envelope da boca: só quando o Noel fala
    hop = SR // FPS; env = []
    for k in range(0, len(voz), hop):
        tt = k / SR
        falando_noel = any(s['who'] == N and s['start'] - .05 <= tt <= s['end'] + .05 for s in segs)
        env.append(float(np.sqrt(np.mean(voz[k:k + hop] ** 2))) if falando_noel else 0.)
    m = np.percentile([e for e in env if e > .005], 92); env = [round(min(1, e / m), 3) for e in env]

    # efeitos sonoros nos momentos em que algo entra na tela
    sfx = np.zeros_like(voz)
    def put(sig, at):
        s = int(at * SR); e = min(len(sfx), s + len(sig)); sfx[s:e] += sig[:e - s]
    ev = {s['ev']: s for s in segs}
    put(whoosh(), ev['preco']['start'] - .25)
    for k, f in [('form', 1046.5), ('cert', 1174.7), ('gift', 1318.5), ('wpp', 1568.0)]:
        put(ding(f), ev[k]['start'] + .1)
    put(whoosh(), ev['cta']['start'] + 1.2)

    mus = music(total).astype(np.float32)
    voice_on = np.repeat(np.convolve(np.abs(np.array([float(np.sqrt(np.mean(voz[k:k + hop] ** 2))) for k in range(0, len(voz), hop)])) > .02,
                                     np.ones(9) / 9, 'same'), hop)
    voice_on = np.pad(voice_on, (0, max(0, len(mus) - len(voice_on))))[:len(mus)]
    mix = voz + mus * (.38 - .26 * voice_on) + sfx * .6
    mix = mix / max(1, np.abs(mix).max() / .97)
    sf.write('audio.wav', mix, SR)
    json.dump({'duration': round(total, 3), 'fps': FPS, 'segs': segs, 'env': env}, open('timeline.json', 'w'), ensure_ascii=False)
    print('total', round(total, 2), 's')


if __name__ == '__main__':
    main()
