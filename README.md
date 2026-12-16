# Twin Windows II: Night Line

[![make.fun competition](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/joyrichh/makefun-best-spot-the-difference-game-20261216-0400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/joyrichh/makefun-best-spot-the-difference-game-20261216-0400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

A spot-the-difference game for the [make.fun bounty](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400):
three dense, fully code-drawn scenes — a **Night Train** carriage, a **Rainy Bookshop**
window, and a **Greenhouse at Dawn** — each hiding **12 semantic differences**
(changed sign text, a vanished cat, a swapped price tag, a missing book, a warmer
thermometer…). Two near-identical pictures sit side by side; click a difference on
**either** side and both pictures get marked, with a toast naming what changed.

## How to play

Open `game/index.html` in a desktop browser — it plays fully offline, no network,
no external assets, no libraries. Or serve the entry with `node serve.ts`.

- **Mouse:** click a difference on the left *or* right picture. Found differences get
  numbered rings on both sides; the big counter and the 12 pips track what's left.
- **Magnifier:** hold **Shift** (or toggle with **V**) for a ×1.9 lens that follows
  the mouse, markers included.
- **Keyboard:** arrow keys move the crosshair, **Tab** switches side, **Enter** marks.
- **Hint (H / button):** a pulsing ring on both pictures, −150 points, 20s cooldown.
- **Wrong click:** −5 seconds and your combo resets. **180 seconds** per scene.
- **Scoring:** 100 points per find, +25 per combo step (finds within 9s chain),
  plus a time bonus. Finish a scene for 1–3 **stars** and unlock the next one.
- **P** pause · **M** mute · **R** restart scene · **1/2/3** jump to an unlocked scene.
- Animated scenes (passing signal lights, falling rain, drifting mist, a flapping
  butterfly) run on the same clock for both pictures, so motion is never a false
  difference. All sound is synthesized with WebAudio — no audio files.

## What's inside

- `game/index.html` + `game/src/main.js` — engine: HUD, counter, pips, timer bar,
  score/combo, hints, lens, stars, progression, keyboard + mouse, synth SFX.
- `game/src/scenes.js` — the three scenes as parameterized canvas drawing code;
  each scene is drawn twice from one function and only the 12 listed differences
  branch on the variant, so the pair is near-identical by construction.
- `screenshots/` — four real renders (`?shot=1..4` deterministic states).
- `main.ts` + `vendor/makefun-game.ts` — the make.fun dossier entrypoint and the
  kit's vendored library, copied unchanged from the starter.

MIT licensed — see `LICENSE`.
