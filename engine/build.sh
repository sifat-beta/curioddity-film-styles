#!/bin/sh
# One command: checks first (reading time, layout, motion), then events → mix → 60 fps picture → master (−14 LUFS, no grain).
set -e
LIB=${LIB:-${CURIODDITY_LIB:-$HOME/lemo-opuscar-curioddity}}; [ -d "$LIB" ] || LIB=$HOME/lemo-opuscar; export LIB
HERE=$(cd "$(dirname "$0")" && pwd); NAME=${NAME:-film}
[ -f "$LIB/core/render/mux.sh" ] || { echo "set LIB to the Lemo-Opuscar library folder"; exit 1; }
cd "$LIB"
node core/render/readcheck.mjs "$HERE" --step 0.1 > "$HERE/out/readcheck.txt" || { grep '^BAD' "$HERE/out/readcheck.txt"; echo "reading-time check failed"; exit 1; }
node "$HERE/tools/layoutcheck.mjs" "$HERE" --step 0.25 > "$HERE/out/layoutcheck.txt" || true; tail -1 "$HERE/out/layoutcheck.txt"
# a flag passes if it lasts one sample (a transition), covers under 0.5 % of its text with art, or its text is listed, one per line, in layout-allow.txt (deliberate: a strike, a crack)
left=$(grep '^BAD' "$HERE/out/layoutcheck.txt" | awk -v allow="$HERE/layout-allow.txt" 'BEGIN{while((getline l < allow)>0) if(l!="") A[l]=1}
  { split($0,q,"\""); r=$0; sub(/^BAD +[A-Z ]+ +/,"",r); split(r,tt,"s"); split(tt[1],ab,"–"); pc=-1; if (match($0,/\(([0-9.]+)%\)\)$/)) pc=substr($0,RSTART+1,RLENGTH-4)+0; if (ab[1]==ab[2] || (q[2] in A) || (pc>=0 && pc<0.5)) next; print }')
[ -z "$left" ] || { echo "$left"; echo "layout check failed: fix these, or list a deliberate one in layout-allow.txt"; exit 1; }
node "$HERE/tools/motioncheck.mjs" "$HERE" | tee "$HERE/out/motioncheck.txt" | tail -1; grep -q 'motion ok' "$HERE/out/motioncheck.txt" || { echo "motion check failed (a still stretch over 3 s): see out/motioncheck.txt"; exit 1; }
node core/render/events.mjs "$HERE"
"$LIB/.venv/bin/python" "$HERE/gen_score.py"
"$LIB/.venv/bin/python" "$HERE/mix.py"
# single browser, 10 s chunks (video.mjs workers stall on an 8 GB machine)
(cd "$HERE" && node render.mjs > out/render.log 2>&1) || { tail -5 "$HERE/out/render.log"; echo "render failed"; exit 1; }
sh core/render/mux.sh "$HERE/out/video.mp4" "$HERE/out/mix.wav" "$HERE/$NAME.mp4" 60 0
echo "done: $HERE/$NAME.mp4"
