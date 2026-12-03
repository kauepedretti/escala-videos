# Fluxo v2 (dez/2026): como montar um episódio num chat novo

Antes de tudo: **Regra nº 1** do `claude/instrucoes-producao-videos.md` (`git pull` e varrer TODAS as pastas de `banco/` e a raiz do repositório).

## 1. Ambiente
```
cd /home/claude && git clone https://github.com/kauepedretti/escala-videos.git   # (ou git pull)
bash /home/claude/escala-videos/pipeline/v2/setup_v2.sh
```
Instala as ferramentas em `/home/claude` (scripts, kit da vinheta, `node_modules`). Só 2 núcleos de CPU: no máximo 2 renders em paralelo.

## 2. Pasta do episódio: `/home/claude/epNNn/` (n = "novo")
- `narracao.mp3` (áudio do Kauê), `index.html` (de `v2/index_template.html`, trocando o nome da cena), `render.cjs` (de `v2/render.cjs`), `ln -s /home/claude/ep40/node_modules node_modules`.
- Cena: `sceneNN.js` = código da cena (ver `exemplo-ep42/scene85.js`: HUD, legenda em 46 px, esquema à parte, `window.renderAt(t)`). Legendas em `p.js`.
- Cores: só verde `#3CFF7A` (rodar `python3 fixcolors.py` na cena para trocar laranja/rosa/violeta por verde).
- Imagens do banco entram em base64 (`new Image()` com data URL). Esquemas/IA levam o rótulo "ilustração".

## 3. Áudio refeito (retake) sobre uma cena antiga
`python3 mkwarp.py ANTIGO.mp3 NOVO.mp3 warp.json` alinha as pausas; `python3 injwarp.py scene.js warp.json` adiciona o mapa de tempo à cena. Conferir com `render.cjs stills`.

## 4. Render + final
`python3 run_gen.py NN PORTA DURACAO MODO`
- `na`  = áudio SEM "O universo não é grande." → vai direto para a vinheta "Segue pra próxima escala".
- `slam` = áudio TERMINA em "O universo não é grande." → "É ABSURDO" (voz) + vinheta.
- `ea38:TS` = a própria fala já diz "É absurdo" (TS = instante da fala): "É ABSURDO" só na tela + vinheta.
- DURACAO = duração da fala do áudio novo. Saída: `/home/claude/final/escala-do-absurdo-epNN.mp4` (1080x1920, 30 fps).

## 5. Conferência (sempre)
`./chk.sh NN` gera `mc_NN.jpg` (6 quadros) e o `silencedetect` da emenda; abrir a imagem. Procurar texto sobreposto, legenda abaixo do centro, laranja sobrando, rótulo "ilustração". Emenda: silêncio real (~0,6 s), sem fala cortada.

## 6. Subir
Copiar para `videos/escala-do-absurdo-epNNN.mp4` (**3 dígitos**), `git commit`, `nohup git push origin main &` (arquivo grande, em segundo plano), na ordem dos episódios. Depois, atualizar a planilha (só valores, nunca cores).
