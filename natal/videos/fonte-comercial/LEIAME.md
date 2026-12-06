# Comercial "Noel Chamou" (v3): como trocar as vozes pelo ElevenLabs

## Jeito mais fácil
Gere os 9 áudios seguindo `natal/elevenlabs/ROTEIRO-ELEVENLABS.md` e **envie os arquivos na conversa com o Claude**:
ele coloca na pasta e remonta o vídeo.

## Fazendo você mesmo
1. Coloque os áudios em `falas/` com estes nomes (mp3 ou wav):
   `01_noel_psiu`, `02_noel_surpresa`, `03_mae_imagina`, `04_mae_oferta`, `05_mae_entrega`,
   `06_mae_previa`, `07_mae_fase`, `08_noel_cta`, `09_noel_ho`
2. Rode, nesta pasta:
   ```
   python3 audio_v3.py     # monta o áudio (usa os arquivos da pasta falas/; o que faltar vira voz provisória)
   python3 bg.py           # cenas com movimento de câmera 2.5D -> bg.mp4
   node render_ov.js       # textos, celular e botões por cima + áudio -> comercial.mp4
   ```
   Cenas, legendas e animações se ajustam sozinhas à duração de cada fala.

Requisitos: Python 3 com numpy, opencv-python, soundfile, transformers (Depth Anything V2) e Node com Playwright + ffmpeg.

## Créditos e licenças
- Imagens: geradas por IA (Realistic Vision 5.1, licença CreativeML OpenRAIL-M, uso comercial permitido). Nenhuma pessoa real.
- Profundidade/parallax: Depth Anything V2 Small (Apache 2.0).
- Vozes provisórias: Kokoro-82M (Apache 2.0).
- Música: "Jingle Bells" (domínio público), sintetizada.
- Fontes: Poppins e Great Vibes (SIL Open Font License).
