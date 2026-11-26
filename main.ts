// dog-reviews-mailman-v2 — make.fun entry generator (Node 22+)
// Writes the one-line review to entry.txt in MAKEFUN_OUTPUT_DIR (fallback ".").
import { writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const pick =
  "He blew his dog whistle at me for 47 mornings straight. I buried it under the rosebush. Now he barks himself in.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? ".";
const target = join(outDir, "entry.txt");
writeFileSync(target, pick, "utf8");
chmodSync(target, 0o644);
console.log(`wrote ${target} (${pick.length} chars)`);
