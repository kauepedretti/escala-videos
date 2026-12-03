#!/bin/bash
# uso: chk.sh NN  -> montagem de 6 quadros + silencedetect do final
n=$1; f=/home/claude/final/escala-do-absurdo-ep$n.mp4; d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $f)
ts=$(python3 -c "d=$d;print(' '.join(f'{x:.2f}' for x in [2,d*0.3,d*0.55,d*0.75,d-4.3,d-1.5]))"); i=0; args=""
for t in $ts; do ffmpeg -v error -y -ss $t -i $f -frames:v 1 -vf scale=330:-1 /home/claude/c${n}_$i.jpg; args="$args -i /home/claude/c${n}_$i.jpg"; i=$((i+1)); done
ffmpeg -v error -y $args -filter_complex "hstack=6" /home/claude/mc_$n.jpg
echo "ep$n dur=$d"; ffprobe -v error -show_entries stream=width,height,r_frame_rate -of csv=p=0 $f | tr '\n' ' '; echo
ffmpeg -i $f -af silencedetect=n=-35dB:d=0.2 -f null - 2>&1 | grep silence_ | tail -n 4
