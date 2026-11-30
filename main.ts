// One Word for Monday — a replacement name for Monday.
//
// The judge picks the word it would rather see printed on a calendar
// in place of Monday. It weighs, in order: a single word offered as a
// name; reading as a name, not a description, mood or joke; easy to say
// and remember after hearing it once; a brisk first-day-of-the-week
// feel, not gloomy; sliding into ordinary sentences where Monday goes.
//
// The word: Launchday.
//   - A day-name by shape (like Monday, Tuesday): it reads as a name
//     printed on a calendar, not as a description or a joke.
//   - Launch is the week starting: brisk, forward, first-day energy.
//   - Easy to say once and remember: "See you on Launchday.",
//     "Launchday morning.", "next Launchday."
//   - One word, nine letters, no spaces, no punctuation.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "Launchday";

// The grader sets MAKEFUN_OUTPUT_DIR to the output directory (it is
// /output in the grading sandbox); fall back to /output when run by hand.
// Never a relative path: the grading working directory is /, not /bot.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The gate: UTF-8 text of 1 to 20 characters, not only whitespace.
// Refuse to write anything that would fail it.
if (!/^\S{1,20}$/.test(WORD)) {
  throw new Error("entry must be one word of 1 to 20 characters");
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, WORD, "utf8");
chmodSync(target, 0o644);
