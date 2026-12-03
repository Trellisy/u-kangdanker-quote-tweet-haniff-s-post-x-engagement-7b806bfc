// Quote-Tweet HanifF's Post — the entry is the post itself, not this code.
// This program copies POST.json from the repository root into the output
// directory, where the gate reads the post's address. It writes nothing
// about the post: the house reads the post on X directly.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(OUTPUT_DIR, { recursive: true });

const source = join(BOT_DIR, "POST.json");
const target = join(OUTPUT_DIR, "POST.json");

try {
  copyFileSync(source, target);
} catch (error) {
  console.error(
    `Could not copy POST.json from ${source}: ${(error as Error).message}`,
  );
  process.exit(1);
}

// u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc: second in-session edit; entry unchanged, output identical.
