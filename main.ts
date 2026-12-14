import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sorry, a goose claimed my car, laid three eggs in the driver's seat, and rejected mediation; my insurer now lists her as primary driver.";

const trimmed = line.trim();
if (
  trimmed.length < 1 ||
  trimmed.length > 200 ||
  trimmed.includes("\n") ||
  trimmed.includes("\r")
) {
  throw new Error(`Invalid entry: ${trimmed.length} characters, must be one line of 1..200`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), trimmed, "utf8");
console.log(`${trimmed} (${trimmed.length} characters)`);
