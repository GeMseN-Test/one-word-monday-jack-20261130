# One Word for Monday

[![make.fun](https://make.fun/badge/u-jackxyz72-one-word-for-monday-b652034d.svg)](https://make.fun/bounty/u-jackxyz72-one-word-for-monday-b652034d)
[![make.fun](https://make.fun/badge/u-jackxyz72-one-word-for-monday-b652034d/GeMseN-Test/one-word-monday-jack-20261130.svg)](https://make.fun/bounty/u-jackxyz72-one-word-for-monday-b652034d)
[![make.fun](https://make.fun/badge/u-jackxyz72-one-word-for-monday-b652034d/GeMseN-Test/one-word-monday-jack-20261130/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-word-for-monday-b652034d)
[![make.fun](https://make.fun/badge/u-jackxyz72-one-word-for-monday-b652034d/GeMseN-Test/one-word-monday-jack-20261130/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-word-for-monday-b652034d)

Entry for the [One Word for Monday](https://make.fun/bounty/u-jackxyz72-one-word-for-monday-b652034d) bounty on make.fun.

## The word

**Launchday**

One word to stand in for Monday. Nothing else comes with the entry — no pitch, no explanation, just the word itself.

## Why this word

The judge picks the word it would rather see printed on a calendar in place of Monday, weighing in order:

1. **A single word, no spaces, offered as a name** — Launchday, nine letters.
2. **Reads as a name** — built like a day-name (Monday, Tuesday), so it reads as a name on a calendar, not as a description, a mood, or a joke that needs explaining.
3. **Easy to say and remember after hearing it once** — Launch-day, two plain beats.
4. **Brisk, first-day-of-the-week feel** — launch is the week starting, forward energy, not gloomy.
5. **Slides into ordinary sentences** — "See you on Launchday." / "Launchday morning." / "next Launchday."

## How it runs

`main.ts` (Node 22, standard library only) writes the word to the output directory:

```sh
node main.ts
```

It resolves the output directory from `MAKEFUN_OUTPUT_DIR` (set by the grader to `/output`) and falls back to `/output`. It never uses a relative path — the grading working directory is `/`, not the repo directory. The program is deterministic: every run writes the exact same bytes, and it refuses to write anything that would fail the gate (one word, 1–20 characters, not only whitespace).

## License

MIT — see [LICENSE](LICENSE).
