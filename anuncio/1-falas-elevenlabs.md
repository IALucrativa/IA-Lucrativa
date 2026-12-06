# Falas para o ElevenLabs — Anúncio "Mensagem do Polo Norte"

São **3 vozes**. Gere cada bloco como um áudio separado e baixe em MP3. Os nomes dos arquivos já seguem a ordem da montagem.

| Voz | Quem é | Onde entra |
|---|---|---|
| **Papai Noel** | Senhor, voz grave, calorosa e alegre | Cena 1 (tela dividida) |
| **Criança** | Menino de ~5 anos, empolgado | Cena 1 (reações) |
| **Narradora (mãe)** | Mulher de ~30 anos, voz doce e próxima, tom de conversa | Cenas 2, 3 e 4 |

---

## Configuração no ElevenLabs

- **Modelo:** Eleven Multilingual v2 (melhor sotaque em português do Brasil).
- **Papai Noel:**
  - **Voz:** busque na Voice Library por "Santa", "old man warm" ou "grandpa". Se preferir, crie no **Voice Design** com a descrição:
    `Elderly man, deep warm and jolly voice, Brazilian Portuguese, kind and gentle grandfather tone, slight rasp, speaks slowly with a smile`
  - **Ajustes:** Stability 45% · Similarity 75% · Style 30% · Speaker boost ligado.
- **Narradora:** busque "Brazilian female warm" ou "storyteller". Ajustes: Stability 55% · Similarity 75% · Style 15%.
- **Criança:** o ElevenLabs costuma limitar vozes infantis. A melhor saída é **gravar uma criança da família no celular** (com autorização dos pais), o que fica muito mais natural. Se não der, use a voz mais jovem disponível na Voice Library e aumente o Style.

**Dicas de pronúncia:**
- Escreva **"Rô, rô, rô!"** em vez de "Ho ho ho" (senão a IA lê "ó ó ó").
- Escreva os números por extenso: **"quatro e noventa"**.
- As reticências (…) criam pausas naturais; as vírgulas dão respiração.

---

## CENA 1 — Tela dividida (0s a 10s)

### Arquivo `1a-noel.mp3` — Papai Noel (~9s)
Este é também o áudio que você usa para animar o rosto do Noel (lip sync).
```
Rô, rô, rô! Oi, Davi!
Isso mesmo… eu sei o seu nome!
E já anotei aqui o seu pedido…
uma bicicleta vermelha!
```

### Arquivo `1b-crianca-1.mp3` — Criança (entra depois de "eu sei o seu nome!")
```
Mãe! Ele falou o meu nome!
```

### Arquivo `1c-crianca-2.mp3` — Criança (entra depois de "bicicleta vermelha!")
```
A minha bicicleta! Ele sabe!
```

> Na montagem, abaixe o volume do Noel para cerca de 40% enquanto a criança fala, como se o vídeo estivesse tocando no celular dela.

---

## CENA 2 — Oferta (10s a 27s) · Narradora

### Arquivo `2-narracao-oferta.mp3` (~16s)
Cada linha casa com o que aparece no vídeo `2-oferta.mp4`:
```
Por só quatro e noventa,                                    ← (selo de preço)
seu filho ganha um vídeo do Papai Noel
com o nome, a idade e a foto dele…                          ← (formulário sendo preenchido)
o certificado de criança bem-comportada, pronto pra imprimir… ← (certificado)
o Noel ainda fala do presente que ele pediu…                ← (presente)
e chega tudo no seu WhatsApp.                                ← (WhatsApp)
```
Copie só o texto (sem as setas) para o ElevenLabs:
```
Por só quatro e noventa, seu filho ganha um vídeo do Papai Noel com o nome, a idade e a foto dele… o certificado de criança bem-comportada, pronto pra imprimir… o Noel ainda fala do presente que ele pediu… e chega tudo no seu WhatsApp.
```

---

## CENA 3 — Emoção (27s a 32s) · Narradora

### Arquivo `3-narracao-emocao.mp3` (~5s)
```
Ver o sorriso dele quando o Noel chama pelo nome… não tem preço.
```

---

## CENA 4 — Chamada final (32s a 40s) · Narradora

### Arquivo `4-narracao-cta.mp3` (~7s)
```
A fase da magia passa rápido. Toca no botão aqui embaixo e veja a prévia de graça.
```

---

## Bônus — Roteiro do PRODUTO (o vídeo que o cliente compra)

Use este modelo para cada pedido, trocando o que está entre chaves pelos dados do formulário. Duração de ~35s.
```
Rô, rô, rô! Olá, {NOME}! Aqui é o Papai Noel, falando lá do Polo Norte.
Os meus duendes me contaram que você já está com {IDADE}… nossa, como você cresceu!
E eu fiquei sabendo que você {ELOGIO}. Que orgulho de você!
Por isso, o seu nome já está na minha lista das crianças bem-comportadas.
Eu também anotei o seu pedido: {PRESENTE}. Vou conversar com os duendes pra ver o que dá pra fazer!
Continue sendo essa criança tão especial. Feliz Natal, {NOME}! Rô, rô, rô!
```
**Exemplos de {ELOGIO}:** "ajudou a mamãe a arrumar os brinquedos", "foi muito bem na escolinha", "é um irmão mais velho muito carinhoso".

**Prévia grátis:** gere só a primeira frase ("Rô, rô, rô! Olá, {NOME}!…") e mande com marca d'água. Envie o vídeo completo depois do Pix.
