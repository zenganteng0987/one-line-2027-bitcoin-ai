// One Line for 2027: Bitcoin and AI
// Writes one honest, checkable prediction line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "I'd bet (65%) that in 2027 a publicly documented prompt injection tricks an AI agent into sending over $100,000 in Bitcoin, making hard per-agent wallet caps standard—not smarter models.";

if (line.length < 1 || line.length > 200) {
  throw new Error(`entry line must be 1-200 characters, got ${line.length}`);
}

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, line + "\n", "utf8");
