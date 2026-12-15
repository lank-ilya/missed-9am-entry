// The excuse after missing a 9 AM call: believable, specific, and not
// the usual alarm clock or traffic line. At most 120 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Sorry — my neighbor's smoke alarm went off at 8:55 and I spent the call waving a towel at toast I hadn't made yet.";

if (!line.trim()) {
  throw new Error("entry line must be non-empty");
}
if (line.length > 120) {
  throw new Error(`entry line must be at most 120 characters, got ${line.length}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry line must be a single line");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
