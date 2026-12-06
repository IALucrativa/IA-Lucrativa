# Prompts para gerar os vídeos com IA

Você precisa gerar **2 vídeos de pessoas**. As partes animadas (oferta e chamada final) já estão prontas em `2-oferta.mp4` e `4-cta.mp4`.

---

## VÍDEO A — Papai Noel falando

### Passo 1: criar a imagem do SEU Papai Noel (uma vez só)
Use Midjourney, Flux, Ideogram ou o gerador de imagens do ChatGPT. Formato **1:1** ou **4:5**.

```
Photorealistic close-up portrait of a kind elderly Santa Claus with a full fluffy white beard,
rosy cheeks, twinkling blue eyes and a warm gentle smile, wearing a classic red velvet suit
and red hat with white fur trim. He is sitting in a cozy living room, looking directly at
the camera as if on a video call. Background: softly blurred Christmas tree with warm golden
bokeh lights and wrapped presents. Natural warm lighting, shallow depth of field,
shot on 50mm lens, 4k, realistic skin texture.
```
Gere várias opções e escolha **um** rosto. Use sempre o mesmo Noel em todos os vídeos e pedidos, para criar identidade de marca.

### Passo 2: fazer o Noel falar (lip sync)
Suba a imagem e o áudio `1a-noel.mp3` em uma destas ferramentas:

| Ferramenta | Como usar | Observação |
|---|---|---|
| **HeyGen** (Avatar IV / Photo Avatar) | Foto → "Upload audio" | Muito realista, bom para escalar via API |
| **Hedra** (Character-3) | Imagem + áudio → gerar | Ótimas expressões |
| **Kling** (Lip Sync) | Gere um vídeo da imagem e aplique o Lip Sync com o áudio | Mais movimento de câmera |

Se a ferramenta pedir um prompt de movimento:
```
Santa Claus talking warmly to the camera like a video call, natural head movements,
gentle smiles, occasional nods, eyes sparkling, subtle breathing, static camera.
```

---

## VÍDEO B — Criança (reações)

> **Importante:** o ideal é **gravar uma criança real** (filho, sobrinho, filho de amigos) **com autorização por escrito dos pais**. Reação verdadeira converte mais e evita problemas.
> Se usar criança gerada por IA, **coloque no vídeo o aviso "Cenas ilustrativas"** e marque o anúncio como conteúdo de IA no Meta Ads. Não apresente como depoimento real de cliente.

Gere em **Kling 2.x, Veo 3 ou Hailuo**, formato **9:16**, clipes de 5s. A cena é sempre a mesma sala (sofá bege, árvore de Natal ao fundo, luz de dia) e o mesmo menino (≈5 anos, cabelo castanho, camiseta azul-marinho). Gere uma imagem de referência do menino primeiro e use-a em todos os clipes (image-to-video) para ele não mudar de rosto.

### Imagem de referência do menino
```
Photorealistic photo of a 5-year-old boy with short light-brown hair and brown eyes,
wearing a plain navy-blue t-shirt, sitting on a beige sofa in a bright Brazilian living room,
decorated Christmas tree with warm lights in the background, natural daylight,
shot on iPhone, vertical 9:16, candid home video look.
```

### Clipe B1 — Desconfiado → surpreso (topo da tela dividida, 0–4s)
```
The boy holds a smartphone at chest height and watches it with a skeptical, serious face.
Suddenly his eyes widen and his mouth opens in surprise, he looks up at the camera excitedly.
Handheld home video, natural light, realistic, no text.
```

### Clipe B2 — Explosão de alegria (topo da tela dividida, 6–10s)
```
The boy watching the smartphone suddenly jumps up from the sofa with pure joy, arms raised,
laughing and shouting happily, then sits back down smiling at the phone.
Handheld home video, realistic motion, natural light, no text.
```

### Clipe B3 — Mãe entrega o celular (cena 3, 27–29s)
```
POV shot: a woman's hand with red nail polish hands a smartphone to the smiling boy sitting
on a beige sofa; he reaches out with both arms, giggling with excitement.
Christmas tree in the background, handheld home video, natural daylight.
```

### Clipe B4 — Abraço (cena 3, 29–32s)
```
Close-up of the boy hugging his mother tightly on the sofa, smiling shyly with closed eyes,
warm and emotional moment, Christmas lights softly blurred behind, handheld home video.
```

**Dica:** gere 3–4 variações de cada clipe e escolha a mais natural (mãos e dedos costumam sair estranhos; descarte essas).
