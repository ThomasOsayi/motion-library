// Writes PARTS.json, the structured parts index the orchestrator reads. Run: npm run index
import fs from "fs";
import { buildParts } from "../lib/parts-index.mjs";
const parts = buildParts(process.cwd());
fs.writeFileSync("PARTS.json", JSON.stringify({ generated: new Date().toISOString().slice(0, 10), count: parts.length, parts }, null, 1));
const by = (k) => parts.reduce((o, p) => ((o[p[k]] = (o[p[k]] || 0) + 1), o), {});
console.log(`PARTS.json: ${parts.length} parts`, by("kind"), by("role"), by("cost"));
