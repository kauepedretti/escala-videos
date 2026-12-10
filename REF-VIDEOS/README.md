# REF-VIDEOS: referência de vídeos, vinhetas e pipeline (10/12/2026)

Tudo aqui é referência para criar novos vídeos do canal Escala do Absurdo (1080x1920, 30 fps). O padrão visual a seguir é o dos vídeos desta pasta.

## Vídeos completos (para ver o padrão)
- `ref-completo-COM-e-absurdo-ep104.mp4`: áudio termina em "O universo não é grande." → "É ABSURDO" + vinheta. Usa fotos reais (Hubble, Planck) + esquemas rotulados.
- `ref-completo-SEM-e-absurdo-ep133.mp4`: áudio NÃO termina nessa frase → vai direto à vinheta do "Segue pra próxima escala". Fotos reais e documentos + linha do tempo em esquema.
- `ref-completo-vetor-ep050.mp4`: Observação vazia → vídeo todo em vetor/3D (Vênus desenhado em código, setas, barras), tudo rotulado "ilustração"/"esquema ilustrativo".

## Vinhetas (só o final)
- `vinheta-COM-e-absurdo.mp4` (4,6 s): "É ABSURDO." → logo em partículas, "COMPARTILHE COM UM AMIGO CURIOSO", "SIGA @escaladoabsurdo", voz "Segue pra próxima escala". Entra 0,6 s depois do fim da fala.
- `vinheta-SEGUE-sem-e-absurdo.mp4` (3,6 s): igual, sem o "É ABSURDO". Entra 0,35 s depois do fim da fala.
- Os quadros (PNG) e os áudios (`outro.wav`, `outro_new.wav`) ficam em `pipeline/v2/outro/` (`frn_slam/` e `frn_shared/`).

## `pipeline-atual/` (o que foi usado nos vídeos acima)
- `run_gen.py NN PORTA DURACAO MODO` (`slam` | `na` | `ea38:TS`): renderiza em pedaços de 10 s, junta, mixa áudio + vinheta, grava em `/home/claude/final/escala-do-absurdo-epNN.mp4`.
- `align8.py narracao.mp3 units.json aligned.json` (+ `greedy.py`): alinha cada frase do script às pausas do áudio. `units.json` = lista de `[frase, [palavras em destaque, minúsculas]]`.
- `build_cena.py NN DURACAO` (usa `scene85.js`, `helpers.js` e `body_main.js` da pasta do episódio) → `sceneNN.js`; depois `python3 fixcolors.py sceneNN.js` (só verde #3CFF7A + branco).
- `index.html`, `render.cjs`, `helpers.js`: copiar para a pasta do episódio (troque `scene49` por `sceneNN` no index.html). Ver `pipeline/v2/LEIA.md` para o ambiente (`setup_v2.sh`).
- `exemplo-vetor-ep50/` e `exemplo-fotos-ep133/`: `body_main.js` completos (cenas por grupo de frases, `renderAt(t)`) com units/aligned, como modelo.
- `publish.sh NNN NN "mensagem"`: copia o final para `videos/escala-do-absurdo-epNNN.mp4`, commit e push em segundo plano.
- Mascotes: `banco/mascote/m_feliz|pensando|espanto|orgulhoso|confuso.png` (copiar para `img/`).
