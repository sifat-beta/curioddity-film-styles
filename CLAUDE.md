# CuriOddity film styles

This repo makes CuriOddity explainer films. For any request to make, fix, re-render, score, subtitle or
thumbnail a CuriOddity video, use the `curioddity-paper-lab` skill (`skill/curioddity-paper-lab/SKILL.md`)
and follow it step by step; read `STYLE.md` and `RULES.md` beside it first.

- Films are made in their own folder outside this repo (`sh new-film.sh "<Video>/full"`), never inside
  `engine/` or `examples/`. Read an example film before writing scenes.
- The Lemo-Opuscar library lives in `~/lemo-opuscar-curioddity` (pinned). If it is missing, run `sh setup.sh`.
- Never commit voice recordings, renders (`*.wav`, `*.mp3`, `*.mp4`), `out/`, or personal paths/emails.
- Changes to the engine, the skill or the rules go here, in a commit, so the whole team gets them.
