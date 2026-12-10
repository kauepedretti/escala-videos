#!/bin/sh
# uso: publish.sh NN3 NN_final msg
cd /home/claude/escala-videos && git pull -q && cp ../final/escala-do-absurdo-ep$2.mp4 videos/escala-do-absurdo-ep$1.mp4 && git add videos/escala-do-absurdo-ep$1.mp4 && git commit -qm "$3

Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01RjRiMY9QaWURucMtX2SvFc" && (nohup git push origin main >/tmp/push_$1.log 2>&1 &)
