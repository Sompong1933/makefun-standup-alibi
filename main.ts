// Entry for make.fun's "Standup Alibi Sprint" bounty.
// The alibi itself lives in entry.txt; this program validates it against
// the bounty gate (one sentence, 1-200 characters) and copies it to
// /output/entry.txt, where the judge reads it.
//
// The line (141 chars): the kettle went on strike and formed a picket line
// across the kitchen doorway, so its owner could not reach the laptop
// without crossing it — a domestic-labour-dispute excuse, no generic
// "alarm / traffic / overslept / dog ate my laptop" phrasing.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line = readFileSync(new URL("./entry.txt", import.meta.url), "utf8").trim();

// The gate rejects whitespace-only text, so catch that explicitly instead
// of letting an empty line through as a "valid" 0-character entry.
if (line.length === 0) {
  throw new Error("entry.txt is empty or whitespace only");
}
if (line.length > 200) {
  throw new Error(`entry must be at most 200 characters, got ${line.length}`);
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}
// One sentence: exactly one sentence terminator, at the very end.
const terminators = (line.match(/[.!?]/g) ?? []).length;
if (terminators !== 1 || !/[.!?]$/.test(line)) {
  throw new Error("entry must be exactly one sentence");
}
console.log(`Entry validated: ${line.length} chars, single line.`);

// The grader sets MAKEFUN_OUTPUT_DIR; default to /output for local runs.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line);
console.log(`Wrote ${outDir}/entry.txt (${line.length} chars): ${line}`);
