# Anúncio realista do Papai Noel: como foi feito e como refazer

Tudo roda localmente, sem serviços pagos:

| Etapa | Ferramenta | Licença |
|---|---|---|
| Foto do Papai Noel | Realistic Vision 5.1 + LCM-LoRA (`gen.py`, `refine.py`) | CreativeML OpenRAIL-M (uso comercial permitido) |
| Boca falando | variações da boca geradas por img2img e misturadas pelo volume da voz (`mouth.py`) | idem |
| Vozes | Kokoro-82M: `pm_santa` (Noel) e `pf_dora` (mãe) (`audio_real.py`, `ktts.py`) | Apache 2.0 |
| Música | "Jingle Bells" (domínio público), sintetizada em `../fonte/audio.py` | — |
| Montagem | `cena_real.html` renderizado quadro a quadro (`../fonte/render.js`) + ffmpeg | — |

O Papai Noel é uma pessoa **gerada por IA** (não existe), então não há direito de imagem de terceiros.

Para trocar o nome "João": edite as falas em `audio_real.py` e os textos em `cena_real.html`
(gancho, formulário, certificado, WhatsApp), depois rode `python3 audio_real.py` e o render.
