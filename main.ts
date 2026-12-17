import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One reusable formula plus one filled example, under 40 words in total.
// The slots force a real trigger, a comparable peer, and a measured result,
// so the subject reads as relevant proof rather than a generic pitch.
const formula =
  "Formula: [Name], saw [specific change] — [peer company] [measured result]. Worth seeing how?";
const example =
  "Example: Maya, saw your Austin launch — Northwind cut demo no-shows 31% in six weeks. Worth seeing how?";

const entry = `${formula}\n${example}\n`;

// Fail loudly instead of shipping text the gate or the brief would reject:
// the artifact must stay within 280 characters and under 40 words total.
const wordCount = entry.trim().split(/\s+/).length;
if (entry.length > 280 || wordCount >= 40) {
  throw new Error(`entry too long: ${entry.length} chars, ${wordCount} words`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
