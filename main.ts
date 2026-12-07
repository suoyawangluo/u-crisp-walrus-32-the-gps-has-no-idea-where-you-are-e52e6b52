// The GPS Has No Idea Where You Are — one-line GPS joke.
// Writes exactly one line of dialogue in the voice of a GPS unit
// speaking to a driver who is completely lost.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Turn left in 500 feet — I know it looks like a lake, but I have never been wrong, and I am not starting now.";

// Gate: entry must be 1-200 UTF-8 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 200 || !ENTRY.trim()) {
  throw new Error(`entry length ${ENTRY.length} outside 1-200 chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
