// v3 upgrade: narrows the attack to a poisoned MCP tool description, adds a
// June deadline for the incident, denominates the loss in BTC, and quantifies
// the fix as a $500 daily cap, keeping the honest, falsifiable claim.
// v3 tested locally: output is 196 characters, inside the 1-200 gate, and
// two consecutive runs produce byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "60% chance: by June 2027 a poisoned MCP tool description tricks an AI agent into signing away over 1 BTC in a documented case; by December $500 daily caps, not smarter models, are the default fix.";

if (line.length < 1 || line.length > 200) {
  throw new Error(`entry length ${line.length} is outside 1-200 characters`);
}

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, line + "\n", "utf8");
