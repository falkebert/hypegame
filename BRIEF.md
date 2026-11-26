# Brief for game prototypes (applies to every game)

Read `CLAUDE.md` first (project idea, in German), then `shared/hype.js` (API docs at the top of the file) and `games/_template/index.html` (minimal example).

## Tech
- One game = **one file** `games/<slug>/index.html` with inline CSS/JS. No build, no npm packages, no external images or sounds. Graphics via canvas, SVG, CSS or emoji; sound via `Hype.sfx` / `Hype.tone`.
- Include: `<link rel="stylesheet" href="../../shared/hype.css">` and `<script src="../../shared/hype.js"></script>`.
- `Hype.init({...})` for the splash (title, emoji, date, `hook`), `Hype.end({...})` when the round ends. "Play again" calls `onStart` again, so `onStart` must fully reset state (stop old loops/timers, no duplicate listeners).
- **Do NOT change files in `shared/`**, nor `index.html`. If something is missing, build it inside the game.
- Must work on **phone (touch, portrait ~375×700) and desktop (mouse/keyboard)**. Use Pointer Events. No scrolling/zooming during play. Controls ≥ 44 px. Text at least 14 px.
- Gyro: `Hype.init({gyro:true})`, then read `Hype.tilt.x/y`. Always offer a touch fallback too (e.g. hold left/right half of the screen). Don't treat the resting mouse position as input: only react to mouse movement during the round.
- Round length about 30 s – 3 min. Difficulty ramps. Clear feedback (sound, short shake/flash, `Hype.vibrate`).
- Check syntax: copy the script into a file in your scratchpad and run `node --check`. Do **not** use the browser (others build in parallel; the lead tests afterwards).

## Splash and tutorial (nobody reads before playing)
- The splash shows the title, **one big sentence** (`hook`) and the start button. That sentence is the whole link to the news: what happened, plain facts, max ~90 characters, no rules, no second sentence. No `news`, no `howto`.
- The news must also be readable **from the game itself** within seconds: the setting, the characters and the first thing that happens should make the reference obvious without text.
- **No rules up front.** The game teaches itself while it is being played:
  - The first seconds are safe: one verb, nothing can go wrong yet. Introduce one mechanic at a time, each one when it first matters.
  - Show, don't write: an animated ghost finger / key cap / arrow at the place where the input happens, a pulsing target, a demo move. At most 2–4 words per hint, via `Hype.hint('👆 tap to jump', { ms: 0 })`, cleared the moment the player has done it.
  - Returning players are not coached again: use `Hype.firstRun` (true until the player has finished one round).
  - Anything that cannot be taught this way is too complicated: simplify it or cut it.

## Language
- **All player-facing text is English**: natural, idiomatic, internet-native. Not translated-sounding. Punchy and dry; fewer, better jokes beat many mediocre ones. `<html lang="en">`.
- Dates in the start overlay as e.g. `Nov 19, 2026`.

## Sharing (every game)
- `Hype.end` builds the share text and shows it. Shape is fixed: emoji + title, one optional emoji line, `Score: …`, `→ link`. **No pitch lines** ("can you beat me?", "try it too") anywhere, ever.
- Pass `emoji` in `Hype.init` and a `shareEmoji` line in `Hype.end`: one Wordle-style line (max ~12 glyphs) generated from what actually happened in this round (per decision 🟩/🟥, lives left, items collected, milestones reached, cause of death …). It should make two different rounds look different.
- Keep `unit` short (it appears as `Score: 12 jobs`).

## Content & tone
- Satire about public figures and reported events. Real people only as simple, good-natured caricatures (silhouette + one trademark like a leather jacket or red tie); no photos, nothing sexualized, nothing degrading. No unproven claims stated as fact.
- Genre mechanics (endless jumper, match-3, hidden object, swipe …) are fine, but **no recreations of specific existing games** (names, characters, look, levels). Own look, own twist.
- Look: distinctive and poppy, not generic. The dark base from hype.css is fine, but each game may have its own colour world. Small animations and juice (particles, screen shake, popups) matter a lot.

## What to report back
Per game: slug, what was built, controls, known weaknesses. Plus a catalog entry as a JS object:
`{ slug, title, topic, date:'Nov 19, 2026', sort:'2026-11-19', tagline, genre, emoji, colors:['#hex','#hex','#hex'], newsQuery, chips:['Touch','Gyro',...] }`
(`topic`: 1–2 words like "Nvidia"; `tagline`: one dry sentence, max ~90 characters; `colors`: 3 cover colours, dark → accent; `newsQuery`: a Google News search string that finds the real story; `sort`: ISO date of the event.)
