#!/bin/bash
# Recria o ambiente do fluxo "v2" (dez/2026) em /home/claude. Rodar UMA vez por chat novo.
# uso: bash /home/claude/escala-videos/pipeline/v2/setup_v2.sh
set -e
R=/home/claude/escala-videos/pipeline; V=$R/v2; B=/home/claude
mkdir -p $B/final $B/outro_kit
cp $V/run_gen.py $V/mkwarp.py $V/injwarp.py $V/fixcolors.py $V/align.py $V/chk.sh $V/stills_all.sh $B/ && chmod +x $B/chk.sh $B/stills_all.sh
cp -r $V/outro/frn_slam $V/outro/frn_shared $B/outro_kit/
cp $V/outro/outro.wav $V/outro/outro_new.wav $B/outro_kit/
mkdir -p $B/ep40 && cp $R/package.json $B/ep40/ && (cd $B/ep40 && npm install --silent)
echo "Pronto. node_modules em $B/ep40/node_modules; para cada episódio: ln -s $B/ep40/node_modules /home/claude/epNNn/node_modules"
