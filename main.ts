import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const entry = readFileSync(join(here, "entry.txt"), "utf8").trim();

if (entry.length === 0 || entry.length > 600) {
  throw new Error(
    `entry.txt must be 1-600 characters, got ${entry.length}`,
  );
}

if (entry.trim().length === 0) {
  throw new Error("entry.txt must not be only white space (gate rejects it)");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${entry.length} chars to ${join(outDir, "entry.txt")}`);
