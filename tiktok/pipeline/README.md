# Pipeline TikTok (Yu-Gi-Oh)
Separado do Instagram: sem logo, sem mascote, sem vinheta do Instagram.
- `tk01/`: cena 2D do vídeo 01 (cartas do Sistema Solar). Carta à esquerda (x 60–480), foto real à direita, HUD no topo, fato em verde (~y 1150), legenda de 46 px com base em y 1420, créditos no canto inferior direito.
- Montagem: `npm install` (fontes), imagens em `img/` (fotos do banco do escala-videos + cartas `card-<chave>.png`), `RPORT=94xx node render.cjs stills 1 10 20` para conferir; render em partes com `node render.cjs video INICIO FIM partN`, depois concatenar e juntar o áudio (apad até o fim do CTA).
- Sincronia: `align2.py` alinha as frases da transcrição às pausas do áudio (silencedetect -32 dB, 0,12 s).
- Final: CTA em texto "Siga para mais curiosidades sobre seus animes preferidos" (~3 s em silêncio depois da fala).
