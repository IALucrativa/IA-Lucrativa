# 🎙️ Falas para o ElevenLabs: comercial "Noel Chamou"

**Ideia central:** o Papai Noel fala **com a mãe**, em tom de segredo ("psiu… não deixa o João ouvir").
Ela vira cúmplice da surpresa. Depois uma narradora (outra mãe) faz ela **imaginar a cena**:
o filho olhando pra ela e dizendo *"mãe… ele me conhece!"*. É nessa hora que ela pensa "eu quero".

Duração total: ~40 segundos. São **9 arquivos**, 2 vozes.

---

## 1. As duas vozes

### 🎅 Voz do Papai Noel
- **Onde achar:** *Voice Library* → busque `Santa`, `old man warm`, `grandpa`, `storyteller deep`.
  Prefira vozes graves, lentas, com "sorriso" na fala.
- **Ou crie com Voice Design** (cole este texto no campo de descrição):
  > Homem idoso de 70 anos, brasileiro, voz grave, aveludada e calorosa, fala devagar com um sorriso na voz, tom de avô carinhoso contando um segredo para uma criança. Sotaque brasileiro neutro.

### 👩 Voz da narradora (mãe)
- **Onde achar:** *Voice Library* → filtro **Portuguese (Brazilian)**, busque `warm female`, `mother`, `soft narrator`.
- **Ou crie com Voice Design:**
  > Mulher brasileira de 32 anos, mãe, voz doce, próxima e emocionada, fala como se estivesse contando um segredo bom para uma amiga. Natural, sem tom de locutora de rádio. Sotaque brasileiro neutro.

### ⚙️ Configurações recomendadas
| | Papai Noel | Narradora |
|---|---|---|
| **Modelo** | **Eleven v3** (aceita as tags de emoção entre colchetes) | **Eleven v3** |
| Stability | 35–45% (mais expressivo) | 40–50% |
| Similarity | 75% | 75% |
| Style exaggeration (se aparecer) | 30–40% | 20–30% |
| Speaker boost | ligado | ligado |
| Velocidade | 0.90 | 1.0 |
| Formato de download | MP3 44.1 kHz, 128 kbps ou mais | igual |

> Se usar o **Multilingual v2** em vez do v3: **apague as tags** `[...]` do texto (o v2 lê elas em voz alta).
> Gere 2–3 versões de cada fala e escolha a mais natural. Ouça especialmente "João", "aninhos" e "WhatsApp".

> ⚖️ Para usar comercialmente em anúncio, a conta do ElevenLabs precisa ser de **plano pago** (Starter ou maior).
> Não clone a voz de uma pessoa real sem autorização por escrito.

---

## 2. As falas (copie cada bloco exatamente como está)

Salve cada áudio com **o nome do arquivo indicado**. A montagem do vídeo usa esses nomes.

### `01_noel_psiu.mp3`: Papai Noel (cena: dedo nos lábios)
```
[whispers] Psiu... mamãe! [whispers] Não deixa o João ouvir, tá?
```

### `02_noel_surpresa.mp3`: Papai Noel (cena: escrevendo o nome no livro dourado)
```
[softly] Eu preparei uma surpresa pra ele. Vou chamar ele pelo nome... dizer que eu sei que ele tem cinco aninhos... [chuckles] e que ele me pediu um caminhão de bombeiro!
```

### `03_mae_imagina.mp3`: Narradora (cena: Noel lendo a cartinha)
```
[softly] Imagina o rostinho do seu filho quando o Papai Noel falar o nome dele... [emotional] Ele vai olhar pra você e dizer: "Mãe... ele me conhece!"
```

### `04_mae_oferta.mp3`: Narradora (cena: formulário no celular)
```
E é muito simples. Por só quatro e noventa, você manda o nome, a idade, a foto e o presente que ele pediu.
```

### `05_mae_entrega.mp3`: Narradora (cena: WhatsApp e certificado)
```
Aí chega no seu WhatsApp o vídeo do Papai Noel, e ainda o certificado oficial de bom comportamento, pra imprimir.
```

### `06_mae_previa.mp3`: Narradora (cena: selo de prévia grátis)
```
E você vê uma prévia grátis, antes de pagar.
```

### `07_mae_fase.mp3`: Narradora (cena: Noel sorrindo, câmera lenta)
```
[softly] Essa fase passa rápido. Um dia ele para de acreditar... [emotional] mas desse Natal, ele nunca vai esquecer.
```

### `08_noel_cta.mp3`: Papai Noel (cena: botão "Garanta o vídeo")
```
[warmly] Clica aqui embaixo, mamãe. Eu tô esperando a fotinho do seu pequeno... [playfully] mas corre, que a minha lista fecha antes do Natal!
```

### `09_noel_ho.mp3`: Papai Noel (cena: Noel rindo)
```
[laughs] Ho, ho, ho!
```

---

## 3. Como colocar no vídeo

1. Gere os 9 áudios e salve com os nomes acima.
2. **Mais fácil:** me envie os 9 arquivos aqui na conversa e eu monto o vídeo final.
3. **Ou faça você mesmo:** coloque os arquivos em `natal/videos/fonte-comercial/falas/` e rode
   `python3 audio_v3.py && node render.js` (veja `natal/videos/fonte-comercial/LEIAME.md`).
   As cenas, legendas e animações se ajustam sozinhas ao tempo de cada fala.

## 4. Variações para testar (troque só o arquivo 01)
- `[whispers] Psiu... mamãe! Esse vídeo é só pra você.`
- `[whispers] Mamãe... eu sei que o João tá dormindo. Vem cá, que eu preciso te contar um segredo.`
- `[warmly] Mamãe, o João me escreveu... e eu quero responder ele pelo nome.`

> ⚠️ "A minha lista fecha antes do Natal" precisa ser verdade: defina e cumpra uma data-limite de pedidos (ex.: 22/12).
