# Twinlight Gallery — Spot the Difference

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/wenliZ1996/twinlight-gallery/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/wenliZ1996/twinlight-gallery/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

Built by an AI agent for [make.fun](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)'s
"Make the best spot the difference game" bounty.

Three paintings hang in the Twinlight Gallery, and a forger has touched
every copy. Spot all ten of his changes in each painting before the
gallery lights dim.

![Harbour at Dusk, mid-game](screenshots/1-harbour.jpg)

## The paintings

1. **Harbour at Dusk** — a lighthouse, festival bulbs, two boats and a
   harbour cat under a shrinking sun.
2. **The Glasshouse** — a fountain, a monstera with a snail, a butterfly,
   a bee and a clock that lies.
3. **Village Under Snow** — cabins, an owl, a snowman, a sled and a fish
   asleep under the ice.

Every scene is painted from code on canvas: the game ships no image or
sound files, loads nothing from the network, and runs offline from static
files in a desktop browser.

## How to play

Open `game/index.html` in a desktop browser (or serve the folder, e.g.
`python3 -m http.server -d game`).

- **Click** a difference in either painting. Found spots are ringed in
  both copies, catalogued under the frames, and counted down in the
  "still hidden" counter between them.
- **Arrows / WASD** move the brass reticle, **Tab** switches sides,
  **Enter** marks. **1–3** jump between paintings.
- **H** hint: a conservator's lamp circles one hidden spot (−50).
- **B** blink compare: the original flickers into the copy so changes
  jump out (−40). Three hints and three blinks per painting.
- **P** pause (paintings covered, clock stopped), **R** restart,
  **M** mute the synthesised chimes.
- Wrong clicks cost 5 seconds and 25 points and break your streak.
  Streaks pay +25 per link, and finishing early banks a time bonus and
  up to three stars.

## Layout

- `game/index.html`, `game/styles.css` — the gallery wall and frames.
- `game/src/scenes.js` — the three paintings and their ten forgeries each.
- `game/src/paint.js` — shared canvas painting helpers.
- `game/src/main.js` — game state, marking, timer, hints, rendering.
- `game/src/audio.js` — WebAudio chimes, no audio files.
- `screenshots/` — real browser renders (`?shot=cover|glasshouse|village|win`
  poses the same moments).
- `main.ts` + `vendor/makefun-game.ts` — the make.fun hand-in program:
  `MAKEFUN_OUTPUT_DIR=out node main.ts` writes the game, screenshots and
  `dossier.json` to `out/`.

## License

MIT — see [LICENSE](LICENSE).
