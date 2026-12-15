# Gerador da série "Pare antes de…"

Cópia dos scripts usados para gerar os vídeos de 7 rodadas com letras falsas.

- `build_round.py <tema> <saida.html>`: monta o HTML do vídeo a partir de `melancia_base.html` + um tema (`*_theme.py`).
- `round_audio.py meta.json saida.wav`: sintetiza o áudio (sem "ding" no frame da letra).
- `render_mp4.sh <pasta> <saida.mp4>`: renderiza os frames (Playwright), gera o áudio e codifica o MP4.

Os caminhos dentro dos scripts apontam para a pasta temporária da sessão em que foram criados;
para usar de novo, ajuste a variável `S` / os caminhos para esta pasta.

Regras da série: 7 rodadas (1 letra por rodada), tempos de 1,3 a 2,1 s com curvas variadas e "fintas",
letra falsa diferente a cada frame e a certa só no frame do 0 ms, explosão de desenho, painel com 6 estados.

## Estilo "flat" (PAUSE QUANDO … BATER)
Desenho vetorial com contorno escuro, sala escura com luminária e spot, HUD com régua "IMPACTO".
8 quedas por vídeo, sem palavra secreta: o desafio é pausar no 0 ms (o quadro do 0 ms mostra o objeto encostando no chão).
`python3 _gerador/flat/build_flat.py <vaso|ovo|bolo> videos/flat_<nome>` gera html + render.js + audio.py.
Para um objeto novo, copie `vaso.js` e troque CFG (títulos, tempos A, estilos ST) e OBJ (draw / after).
Versão HQ (gibi): `python3 _gerador/flat/build_flat.py <vaso|ovo|bolo> videos/hq_<nome> engine_hq` (fonte Bangers, OFL).
Versão neon synthwave: `python3 _gerador/flat/build_flat.py celular videos/neon_celular engine_neon` (fonte Audiowide, OFL). Qualquer cena funciona nas 3 estéticas.

## Cérebro dividido (dois jogos de copinho ao mesmo tempo)
`python3 videos/_gerador/cerebro/build.py copos videos/cerebro_copos` e depois
`RENDER_TMP=<pasta temporaria> bash videos/_gerador/render_mp4.sh cerebro_copos saida.mp4`.
Variantes ficam em VARS no build.py: cores, padrão dos copos (dots, zig, stars, bands), posição inicial das bolinhas,
resposta desejada (índice 0-2), velocidade (slow/fast em frames por troca) e duração do embaralhamento.
Variante "conte os dois" (ovelhas em cima, peixes embaixo, com pegadinhas): `python3 videos/_gerador/cerebro/build.py ovelhas videos/cerebro_ovelhas`.
As respostas saem no log do render.js e no META.answers; mude `seeds`, `decoy` e `count` no build.py para gerar outra rodada.
Variante de Natal (presentes + gorros, neve e sala com pisca-pisca): `python3 videos/_gerador/cerebro/build.py natal videos/cerebro_natal`. Objetos: obj=cup|gift|hat|neon, item=ball|star|bauble|orb, bgk=snow|sala|neon (variante `neon`).
