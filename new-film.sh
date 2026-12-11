#!/bin/sh
# Start a film folder: the engine plus a working example to build from (default: the hemp THC ban).
# usage: sh new-film.sh <folder> [thc-hemp-ban|chinese-car-ban]
# Then put the voiceover in <folder>/audio/vo.wav and follow the skill (SKILL.md) from step 2.
set -e
[ -n "$1" ] || { echo "usage: sh new-film.sh <folder> [example]"; exit 1; }
HERE=$(cd "$(dirname "$0")" && pwd); EX=${2:-thc-hemp-ban}
[ -d "$HERE/examples/$EX" ] || { echo "✗ no example '$EX' (have: $(ls "$HERE/examples" | tr '\n' ' '))"; exit 1; }
[ ! -e "$1" ] || [ -z "$(ls -A "$1" 2>/dev/null)" ] || { echo "✗ $1 exists and isn't empty"; exit 1; }
mkdir -p "$1/audio" "$1/out"
cp -R "$HERE/engine/." "$1/"
cp -R "$HERE/examples/$EX/." "$1/"
echo "✓ $1 (engine + $EX as the starting point; replace its sc_*.js, kit, words.json, gaps.json, gen_score.py and poster.js)"
