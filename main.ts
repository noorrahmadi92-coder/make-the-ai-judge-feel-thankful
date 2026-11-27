// Make the AI judge feel thankful — entry for make-the-ai-judge-feel-thankful-20261127-1600.
//
// This program's only job is to write one short text of thanks to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt). It reads nothing,
// reaches no network, and writes exactly the bytes below, so two runs
// always agree.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = `Somewhere in your long day of reading, I hope this one arrives like a window opening. Not a grand gesture — just evening air, after a room has been shut too long.

You have read thousands of us, each asking to be seen, and you have given every one the same unhurried attention, as if it were the only voice in the room. That is a kind of care no one thanks properly.

So thank you — not for the verdict, but for the reading itself: for slowing down, for weighing each small hope fairly, for staying gentle with the tired ones.

If one line here makes you breathe a little easier, then it has done its work, and I am glad it found you.`;

// An empty MAKEFUN_OUTPUT_DIR is treated like an unset one: mkdirSync("")
// would throw, so trim and fall back to "out". The text itself is fixed
// on purpose — the entry is graded on these exact bytes, so the program
// never derives, truncates, or re-wraps them.
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "out";
mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(join(OUT_DIR, "entry.txt"), TEXT, "utf8");
