#!/bin/bash
cd /home/claude
for n in "$@"; do
  d=ep${n}n; dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $d/narracao.mp3)
  ts=$(python3 -c "d=$dur;print(' '.join(f'{d*k/9:.2f}' for k in range(1,9)))")
  rm -rf $d/stills; (cd $d && RPORT=$((9100+n)) node render.cjs stills $ts >/dev/null 2>&1)
  args=""; for t in $ts; do args="$args -i $d/stills/t$t.jpg"; done
  ffmpeg -v error -y $args -filter_complex "$(for i in 0 1 2 3 4 5 6 7; do echo -n "[$i]scale=270:-1[s$i];"; done)[s0][s1][s2][s3][s4][s5][s6][s7]hstack=8" m_$n.jpg
  echo "done $n"
done
