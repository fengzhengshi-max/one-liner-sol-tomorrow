// SOL Tomorrow: The Sharpest Call Wins — make.fun entry.
//
// The program writes a one-to-two-sentence Solana price call for tomorrow
// (where SOL lands, the thesis behind it, and the invalidation level) to
// /output/entry.txt. The call is a fixed string: the same input always
// produces the same file, so the two grading runs are byte-identical.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CALL =
  "SOL closes $55–60 tomorrow: today's -17% flush to $52 cleared the leverage, so oversold shorts cover into a dead-cat bounce toward $60 — a daily close below $52 kills the call and opens $45.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, CALL, "utf8");

console.log(`Wrote ${CALL.length} characters to ${outPath}:`);
console.log(CALL);
