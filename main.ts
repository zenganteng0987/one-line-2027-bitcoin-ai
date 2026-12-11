// v2 upgrade: adds a December deadline to the prediction and tightens the
// line from 186 to 180 characters, keeping the same honest, falsifiable claim.
// The fix named is a spending cap, not a smarter model.
// v2 tested locally: output is 180 characters, inside the 1-200 gate.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "65% chance: in 2027 a documented prompt injection drains over $100,000 in Bitcoin from an AI agent, and by December hard per-agent caps — not smarter models — are the standard fix.";

if (line.length < 1 || line.length > 200) {
  throw new Error(`entry length ${line.length} is outside 1-200 characters`);
}

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, line + "\n", "utf8");
