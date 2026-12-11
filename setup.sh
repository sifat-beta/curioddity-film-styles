#!/bin/sh
# One-time setup on a teammate's machine (macOS or Linux), so films come out exactly like the channel's:
#   1. the Lemo-Opuscar library, pinned to the commit these films were made with, in ~/lemo-opuscar-curioddity
#      (its own folder: the Lemo-Opuscar plugin keeps ~/lemo-opuscar on the latest main, which can drift)
#   2. its packages (Node, headless browser, Python core tier) via the library's own setup script
#   3. local speech-to-text (faster-whisper) for word timings
#   4. the sampled instruments the score uses
#   5. the Claude Code skill, linked into ~/.claude/skills so Claude can use it from any folder
# Safe to run again. usage: sh setup.sh
set -e
PIN=439b98af08b04400f8fd8a8dd19cd773c0c96532
REPO=https://github.com/lemomo-ai/lemo-opuscar.git
LIB=${CURIODDITY_LIB:-$HOME/lemo-opuscar-curioddity}
HERE=$(cd "$(dirname "$0")" && pwd)

miss=""; for c in git node python3 ffmpeg; do command -v "$c" >/dev/null 2>&1 || miss="$miss $c"; done
[ -z "$miss" ] || { echo "✗ install these first:$miss   (macOS: brew install git node python ffmpeg)"; exit 1; }

# 1. the pinned library
if [ ! -d "$LIB/.git" ]; then
  echo "↓ Lemo-Opuscar library → $LIB"
  git clone --quiet --filter=blob:none --sparse "$REPO" "$LIB"
  (cd "$LIB" && git sparse-checkout set --no-cone '/*' '!/styles/*/demo/' '!/styleboard/' '!/docs/readme/' '!/docs/cover.jpg' '!/styles/*/poster.jpg')
fi
if [ "$(git -C "$LIB" rev-parse HEAD)" != "$PIN" ]; then
  git -C "$LIB" diff --quiet || { echo "✗ $LIB has local changes; move them away and run again"; exit 1; }
  git -C "$LIB" fetch --quiet origin
  git -C "$LIB" -c advice.detachedHead=false checkout --quiet "$PIN"
fi
echo "✓ library at ${PIN%"${PIN#???????}"}"

# 2. its packages (the library's own installer; it leaves a clone it didn't make where it is)
LEMO_OPUSCAR_HOME="$LIB" sh "$LIB/plugin/skills/lemo-opuscar/scripts/setup.sh" deps

# 3. speech-to-text for word timings
"$LIB/.venv/bin/python" -c 'import faster_whisper' 2>/dev/null || {
  echo "↓ faster-whisper"
  if command -v uv >/dev/null 2>&1; then uv pip install --quiet --python "$LIB/.venv/bin/python" faster-whisper==1.2.1
  else "$LIB/.venv/bin/python" -m pip install --quiet faster-whisper==1.2.1; fi; }
echo "✓ faster-whisper (the medium.en model downloads on first use, ~1.5 GB)"

# 4. the score's sampled instruments
(cd "$LIB" && .venv/bin/python core/audio/sampler.py --need "$HERE/examples/thc-hemp-ban/gen_score.py" "$HERE/engine/mix.py")

# 5. the skill
mkdir -p "$HOME/.claude/skills"
ln -sfn "$HERE/skill/curioddity-paper-lab" "$HOME/.claude/skills/curioddity-paper-lab"
echo "✓ skill linked: ~/.claude/skills/curioddity-paper-lab"
echo "done. Start a film:  sh $HERE/new-film.sh \"<folder>\"   then open Claude Code there."
