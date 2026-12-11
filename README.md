# CuriOddity film styles

Everything needed to make CuriOddity explainer films that look and sound exactly like the channel's,
on your own Mac with your own Claude account: the drawing engine, the production rules, a Claude Code
skill that runs the whole pipeline, and two finished films as worked examples.

| Style | Used for | Where |
|---|---|---|
| **Paper Lab** | 16:9 explainers: news, law, money, science stories (Bitcoin crash, Chinese car ban, hemp THC ban) | this repo |
| **Chrome Inventor** (3D) | the "Accidentally Invented" format | [sifat-beta/Accidentally-Invented](https://github.com/sifat-beta/Accidentally-Invented) |

## Set up once (about 10 minutes)
1. Install [Claude Code](https://docs.claude.com/en/docs/claude-code) and sign in with your own Claude account.
2. Install the tools: `brew install git node python ffmpeg` (macOS).
3. Clone this repo and run the setup:
   ```sh
   git clone https://github.com/sifat-beta/curioddity-film-styles.git
   cd curioddity-film-styles
   sh setup.sh
   ```
   It downloads the open-source [Lemo-Opuscar](https://github.com/lemomo-ai/lemo-opuscar) library into
   `~/lemo-opuscar-curioddity`, **pinned to the exact version these films were made with** (so results
   match), installs its packages, local speech-to-text and the score's instruments, and links the skill into
   `~/.claude/skills/`.

## Make a film
Put the voiceover, script and production guide in a folder, open Claude Code there and say:

> Make this video in the CuriOddity Paper Lab style. VO: `VO.mp3`, script and guide below. 16:9.

Claude follows [`skill/curioddity-paper-lab/SKILL.md`](skill/curioddity-paper-lab/SKILL.md): word timings from
the audio, a beat plan, scene code, the three checks (reading time, layout, motion), score and mix,
a ~16-minute render, poster, subtitles and a fact-check list. By hand: `sh new-film.sh "<Video>/full"`.

## What's here
| Path | What it is |
|---|---|
| `skill/curioddity-paper-lab/` | the Claude skill: `SKILL.md` (pipeline), `STYLE.md` (the look), `RULES.md` (the owner's rules) |
| `engine/` | the shared engine: drawing, props, key text, transitions, checks, mix, chunked renderer, fonts |
| `examples/thc-hemp-ban/` | a complete film's source (5:39): scenes, its object kit `thc.js`, word timings, score plan, poster |
| `examples/chinese-car-ban/` | a second complete film (5:56) |
| `tools/srt.py` | subtitles from word timings + chapter gaps |
| `setup.sh`, `new-film.sh` | one-time setup; start a film folder |

Voice recordings and rendered videos are not in the repo. To re-render an example, put its voiceover in
`audio/vo.wav` of a folder made with `new-film.sh <folder> <example>`.

## Updating
When the style or the rules change, the change is made here and pushed; everyone runs `git pull`.
Don't change `PIN` in `setup.sh` casually: a newer library can change how films render.

## Licences
See [NOTICE.md](NOTICE.md).
