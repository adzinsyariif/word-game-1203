# Word Surgeon

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/adzinsyariif/word-game-1203/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/adzinsyariif/word-game-1203/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

**One sick letter. One letter swap. Save the word!**

Word Surgeon is a tiny browser word game. Each patient is a word with one
glowing-red *sick letter*. Replace exactly that letter with a different one so
the result is a real word from the clinic's word list — `CAT` with a sick
`A` becomes `COT` when you press `O`.

## Rules

- A good swap scores points (rare letters like Q, Z, J, X pay the most) and
  builds a streak multiplier (every 3 saves in a row raises it).
- A bad swap (result not in the word list) costs 3 seconds and breaks the streak.
- From level 2 some patients have **two sick letters** — type two letters.
- A hint reveals one correct letter for 5 seconds of clock.
- Save **12 words in 90 seconds** to win; run out of time and the patient flatlines.

## Controls

- Keyboard `A`–`Z` or click the on-screen keyboard to type a replacement letter.
- `Enter` starts, `Esc` pauses. Buttons: Start, Hint, Pause, How to play, Play again.

## The twist

Most word games ask you to *build* or *guess* whole words. Word Surgeon asks you
to *repair* one: the puzzle is choosing the single letter whose swap turns a
sick word into a healthy one, under time pressure, with streaks rewarding
chains of quick surgeries. The how-to-play panel, the pulsing sick tile, and
the instant ✔/✘ feedback line make every rule readable on screen.

## Run it

Serve `game/` with any static server and open `index.html` — no install, no
network. Locally: `node serve.ts`, then open http://localhost:8080.
Hand-in program: `MAKEFUN_OUTPUT_DIR=out node main.ts`.
