// Missed the 9 AM call. The excuse has to be believable enough to
// sting and funny enough to be forgiven, with no alarm-clock clichés
// and no traffic report. A neighbor's smoke alarm does the job.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// First draft had the towel-waving in present tense; the revision
// puts it across the whole call, which is where the comedy sits.
const excuseLine =
  "Sorry — my neighbor's smoke alarm went off at 8:55 and I spent the call waving a towel at toast I hadn't made yet.";

// This bounty caps the excuse at 120 characters. Check the length
// before writing anything, so a bad edit fails loudly on my machine.
function checkExcuse(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("an empty excuse forgives nothing");
  }
  if (text.length > 120) {
    throw new Error(`excuse is ${text.length} characters, cap is 120`);
  }
  if (text.includes("\n")) {
    throw new Error("one line only; a saga sounds invented");
  }
}

// Send only the checked version; the towel story needs no sequel.
checkExcuse(excuseLine);

// The grader reads entry.txt from the output directory it names.
const excuseOutputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(excuseOutputDir, { recursive: true });
writeFileSync(join(excuseOutputDir, "entry.txt"), excuseLine, "utf8");
