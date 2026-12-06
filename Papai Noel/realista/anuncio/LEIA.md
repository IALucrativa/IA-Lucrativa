# Anúncio "Recadinho do Noel" (35 s)

Mesma estrutura do vídeo de referência, com material próprio (nada do vídeo original foi usado):

| Tempo | Cena |
|---|---|
| 0–9,5 s | Tela dividida: a reação em cima, o Noel embaixo. Balão "O Lucas não acreditava no Papai Noel... até ouvir o nome dele 😱" |
| 9,5–11,5 s | Etiqueta "SÓ R$ 4,90" |
| 11,5–24 s | Celular: formulário (nome, idade, presente) → certificado → presente → entrega no WhatsApp, com selinhos ✓ |
| 24–29 s | A reação em tela cheia: "a maior alegria do Natal" |
| 29–35 s | Preço + "GARANTA O VÍDEO DO SEU FILHO" + 👇 |

## Falta só você
1. **O vídeo do seu Papai Noel:** salve como `projeto/public/noel.mp4` (vertical, uns 10 s, o Noel dizendo "Olá, Lucas!"). Ele entra sozinho na metade de baixo da abertura, no lugar do lacre. Peça ao Claude para renderizar de novo.
2. **A narração:** grave (ou gere numa ferramenta de voz) o texto abaixo, salve como `projeto/public/narracao-anuncio.mp3` e peça para renderizar de novo. As legendas já estão no tempo deste texto.
3. **O preço:** está R$ 4,90 (igual à referência). Para mudar, troque `PRECO` no começo de `projeto/src/realista/Anuncio.tsx` ou peça ao Claude.

## Texto da narração (35 s)
| Tempo | Fala |
|---|---|
| 0,3 s | O Lucas não acreditava no Papai Noel... |
| 4 s | até ouvir o nome dele! |
| 5,8 s | (criança) Mãe, ele falou meu nome! |
| 7,8 s | E falou do presente! |
| 9,5 s | Por só quatro e noventa, |
| 11,5 s | vídeo personalizado com o nome, a idade |
| 15,7 s | e o certificado oficial de bom comportamento. |
| 19,5 s | O Noel fala do presente e chega no seu WhatsApp. |
| 24 s | A maior alegria do Natal: ouvir o Noel chamar pelo nome. |
| 29 s | É rápido, então clica aqui embaixo e garanta o seu! |

## Só anuncie o que você entrega
O anúncio promete: nome, idade, presente, **certificado para imprimir** e entrega no WhatsApp. O certificado já está pronto (`certificado-exemplo-lucas.png`, A4 deitado). Para cada cliente, peça ao Claude o certificado com o nome da criança. Se mudar algo no produto, mude o anúncio também.
