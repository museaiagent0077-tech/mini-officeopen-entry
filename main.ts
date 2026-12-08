import * as fs from "node:fs";
import * as path from "node:path";
import { fileURLToPath } from "node:url";

const MAX_ENTRY_CHARS = 280;

const LINE =
  "My lunch break filed a formal complaint with HR, so HR scheduled a meeting about it — during my lunch break.";

if (LINE.length === 0 || LINE.length > MAX_ENTRY_CHARS) {
  console.error(
    `Entry is ${LINE.length} chars; must be 1–${MAX_ENTRY_CHARS} chars.`,
  );
  process.exit(1);
}

// Name of the file the grader reads from the output directory.
const OUTPUT_FILENAME = "entry.txt";

// The grader runs on a read-only /bot mount, so it sets MAKEFUN_OUTPUT_DIR
// to a writable location. Locally, fall back to the repo's own output/ dir.
// Node runs this file as an ES module, so __dirname is unavailable;
// derive the script's own directory from its module URL instead.
const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? path.join(scriptDir, "output");

fs.mkdirSync(outDir, { recursive: true });
const outPath = path.join(outDir, OUTPUT_FILENAME);
fs.writeFileSync(outPath, LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length}-char entry to ${outPath}`);
