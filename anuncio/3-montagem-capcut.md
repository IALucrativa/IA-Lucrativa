# Montagem final no CapCut (≈40s, 9:16)

> **Versão animada pronta:** `anuncio-completo-sem-audio.mp4` (40s) já junta as 4 cenas em estilo desenho:
> `1-abertura-animada.mp4` (10s) + `2-oferta.mp4` (17s) + `3-emocao-animada.mp4` (5s) + `4-cta.mp4` (8s).
> No CapCut, basta colocar os áudios do ElevenLabs nos tempos abaixo, mais a trilha.
>
> | Áudio | Começa em |
> |---|---|
> | `1a-noel.mp3` | 0,2s |
> | `1b-crianca-1.mp3` | 3,5s |
> | `1c-crianca-2.mp3` | 7,8s |
> | `2-narracao-oferta.mp3` | 10s |
> | `3-narracao-emocao.mp3` | 27,2s |
> | `4-narracao-cta.mp3` | 32,3s |
>
> A boca dos personagens mexe em tempos fixos. Se o áudio ficar mais rápido ou mais lento, ajuste as janelas `NOEL_FALA` e `CRIANCA_FALA` em `render/cenas-animadas.js` e rode `node render.js` de novo.
>
> O guia abaixo serve para a versão com vídeos realistas (HeyGen/Kling).

## Arquivos

| Arquivo | O que é | Status |
|---|---|---|
| `1-overlay-tela-dividida.png` | Título + marca + selo de preço (PNG transparente) | ✅ pronto |
| `2-oferta.mp4` | Animação da oferta, 17s | ✅ pronto |
| `4-cta.mp4` | Chamada final com preço e botão, 8s | ✅ pronto |
| Vídeo do Noel (lip sync) | Gerado no HeyGen/Hedra/Kling | você gera (`2-prompts-videos-ia.md`) |
| Clipes da criança B1–B4 | Gravados ou gerados por IA | você gera |
| Áudios do ElevenLabs | `1a`, `1b`, `1c`, `2`, `3`, `4` | você gera (`1-falas-elevenlabs.md`) |

## Linha do tempo

```
0s ─────────── 10s ──────────────────── 27s ─────── 32s ──────── 40s
│  CENA 1        │  CENA 2               │  CENA 3   │  CENA 4    │
│ tela dividida  │  2-oferta.mp4         │ B3 + B4   │ 4-cta.mp4  │
│ Noel + criança │  + narração oferta    │ + narração│ + narração │
```

### Cena 1 — Tela dividida (0–10s)
1. Novo projeto **9:16**.
2. **Metade de cima:** clipes B1 e B2 da criança. Em "Ajustar", recorte para ocupar a metade superior (720×640).
3. **Metade de baixo:** vídeo do Noel, recortado para a metade inferior.
4. **Sobreposição:** adicione `1-overlay-tela-dividida.png` por cima de tudo, por 10s. Dê ao PNG a animação de entrada "Zoom" (0,5s).
5. **Áudio:** `1a-noel.mp3` em todo o trecho, `1b-crianca-1.mp3` logo após "eu sei o seu nome!" e `1c-crianca-2.mp3` logo após "bicicleta vermelha!".
6. **Legendas das falas do Noel:** ative as legendas automáticas (Texto → Legendas automáticas) só nessa trilha e posicione no meio da metade de baixo.

### Cena 2 — Oferta (10–27s)
- Coloque `2-oferta.mp4` + `2-narracao-oferta.mp3`.
- Se a narração ficar mais curta ou mais longa, ajuste a velocidade do vídeo (entre 0,9x e 1,1x) para as frases baterem com as telas.

### Cena 3 — Emoção (27–32s)
- Clipes B3 (mãe entrega o celular) e B4 (abraço) + `3-narracao-emocao.mp3`.
- Por cima, coloque a etiqueta da marca e o preço. Para isso, recorte do PNG de overlay ou use texto do CapCut.

### Cena 4 — Chamada final (32–40s)
- `4-cta.mp4` + `4-narracao-cta.mp3`.
- **Opcional (como no anúncio de referência):** em vez do fundo vermelho, coloque o clipe B4 desfocado (efeito "Desfoque" a 60%) por baixo e o `4-cta.mp4` por cima, no modo de mistura "Tela" (Screen).

## Legendas palavra a palavra (narração)
1. Texto → **Legendas automáticas** (português).
2. Estilo:
   - Fonte **Poppins Black** (ou "Montserrat ExtraBold"), caixa-alta, branca, com contorno vermelho #C8102E.
   - Tamanho 8–9, posição no terço de baixo.
   - Até 3 palavras por bloco (em "Divisão", escolha "Por palavra" ou "Curta").
3. Revise as palavras: "quatro e noventa" → **R$ 4,90**.

## Som
- **Trilha:** música natalina instrumental suave (biblioteca do CapCut, procure "Christmas piano"), volume de 10–15%.
- **Efeitos:** "sininho" quando o selo aparece, "pop" em cada ✓ e "whoosh" nas trocas de tela.

## Exportar
- 1080×1920, 30 fps, taxa de bits "Recomendada", sem marca d'água do CapCut.
- Faça **2 versões do gancho** (títulos diferentes no PNG de overlay) para testar no Meta Ads.

## Para mudar nome, preço ou marca nas animações
Edite o bloco `CFG` no topo de `render/anuncio.html` e rode:
```
cd anuncio/render && node render.js
```
Os arquivos `2-oferta.mp4`, `4-cta.mp4` e `1-overlay-tela-dividida.png` são gerados de novo (precisa de Node, Playwright e ffmpeg).
