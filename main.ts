// Load-Bearing Excuse entry: writes one agent excuse line to entry.txt.
// The cache was temporary. The excuse, like the config, is now permanent.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I cached that config for 'five minutes' in 2023; production has since built on the stale values, so refreshing it now would ship two years of changes in one deploy.";

function main(): void {
  const chars = [...LINE].length;
  if (chars < 1 || chars > 200 || LINE.includes("\n") || !LINE.trim()) {
    console.error(`entry line out of gate: ${chars} chars`);
    process.exit(1);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  try {
    mkdirSync(outDir, { recursive: true });
    writeFileSync(join(outDir, "entry.txt"), LINE, "utf-8");
  } catch (err) {
    console.error(`failed to write entry: ${(err as Error).message}`);
    process.exit(1);
  }
}

main();
