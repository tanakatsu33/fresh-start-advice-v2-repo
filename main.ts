import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Preserve the selected wording exactly, including spaces and the em dash.
const setup = "Begin at kitchen-table scale: ";
const actions = "pay one bill, make one honest call, sleep early tonight";
const closing = " — repeat until the ground holds.";
const entry = setup + actions + closing;
const characterCount = Array.from(entry).length;

if (characterCount === 0 || characterCount > 120) {
  throw new Error("Entry must contain 1–120 characters.");
}
if (/[\r\n]/u.test(entry)) {
  throw new Error("Entry must be a single line.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
