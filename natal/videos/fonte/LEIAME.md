# Como gerar os vídeos de novo

1. `pip install piper-tts numpy` e baixe a voz `pt_BR-cadu-medium` (.onnx e .onnx.json) do
   huggingface.co/rhasspy/piper-voices para esta pasta.
2. Edite as falas e as legendas em `audio.py` (dicionário `ROTEIROS`).
3. `python3 audio.py inicio` e `python3 audio.py final` (geram a voz, a música e os tempos).
4. `node render.js inicio` e `node render.js final` (precisa de Playwright e ffmpeg).
   O vídeo sai em `inicio/video.mp4` e `final/video.mp4`.

Textos na tela (nome "João", lista, notificação): em `cena.html`.
Fontes: Poppins e Great Vibes (licença SIL Open Font License).
Música: "Jingle Bells" (domínio público), sintetizada no próprio script.
