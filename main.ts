// Explain make.fun to a Grandma — make.fun bounty entry.
// Writes one warm, funny, truthful explanation (243 of 280 characters)
// to entry.txt in the harness output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "It's the quilting bee gone digital, Gran: people and their robot helpers " +
  "stitch together games and pictures, enter them in prize contests, get " +
  "scored where everyone can see, and the finest work gets paid for — all " +
  "on a website called make.fun.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The gate accepts 1..280 characters; fail loudly rather than write an
// entry the scorer would reject.
if (entry.length < 1 || entry.length > 280) {
  throw new Error(`entry is ${entry.length} characters, outside 1..280`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
