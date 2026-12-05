// Orchestrator picker: turns a short brand brief into a ranked page plan from PARTS.json.
// npm run pick -- --industry local --mood calm,editorial --device phone --needs booking,faq --budget light
// Flags: --industry  food|local|hospitality|commerce|software|luxury|culture
//        --mood      calm|playful|editorial|bold|technical|luxe (comma list)
//        --device    phone|desktop   (phone: no heavy parts, prefer parts with a stated mobile behaviour)
//        --budget    light|medium|heavy (most expensive part allowed; at most one heavy part either way)
//        --needs     free words matched against part text (booking, menu, pricing, map, faq, gallery...)
//        --json      print the plan as JSON (for the skill to read)
import fs from "fs";

const args = Object.fromEntries(process.argv.slice(2).reduce((a, x, i, all) => (x.startsWith("--") ? [...a, [x.slice(2), all[i + 1] && !all[i + 1].startsWith("--") ? all[i + 1] : true]] : a), []));
const list = (v) => (typeof v === "string" ? v.split(",").map((s) => s.trim()).filter(Boolean) : []);
const brief = { industry: list(args.industry), mood: list(args.mood), device: args.device || "phone", budget: args.budget || (args.device === "desktop" ? "medium" : "light"), needs: list(args.needs) };
const { parts } = JSON.parse(fs.readFileSync("PARTS.json", "utf8"));
const RANK = { light: 0, medium: 1, heavy: 2 };
const SITE = "https://motion-library-swart.vercel.app";

function score(p) {
  let s = 0;
  const text = `${p.id} ${p.desc} ${p.summary}`.toLowerCase();
  s += 3 * p.industries.filter((t) => brief.industry.includes(t)).length;
  s += 2 * p.moods.filter((t) => brief.mood.includes(t)).length;
  s += 4 * brief.needs.filter((n) => text.includes(n.toLowerCase())).length;
  s += p.kind === "module" ? 2 : 0; // already extracted, cheaper to reuse
  s += Math.min(p.demos.length, 3) * 0.5; // proven in more than one place
  if (brief.device === "phone" && p.mobile) s += 1;
  if (RANK[p.cost] > RANK[brief.budget]) s -= 100;
  if (brief.device === "phone" && p.cost === "heavy") s -= 100;
  return s;
}

const ranked = parts.map((p) => ({ ...p, score: score(p) })).filter((p) => p.score > -50).sort((a, b) => b.score - a.score);
const take = (role, n, used) => ranked.filter((p) => p.role === role && !used.has(p.id)).slice(0, n);
const used = new Set();
const plan = [];
const add = (slot, items) => items.forEach((p) => { used.add(p.id); plan.push({ slot, ...p }); });
add("signature", take("signature", 1, used));
add("section", take("section", 3, used));
add("chrome", take("chrome", 2, used));
add("type", take("type", 1, used));
if (brief.device === "desktop") add("micro", take("micro", 1, used));
// keep at most one heavy part
let heavy = 0;
const final = plan.filter((p) => (p.cost === "heavy" ? heavy++ < 1 : true));
const alt = ranked.filter((p) => p.role === "signature" && !used.has(p.id))[0];

if (args.json) { console.log(JSON.stringify({ brief, plan: final, alternativeSignature: alt || null }, null, 1)); process.exit(0); }
console.log(`Brief: ${JSON.stringify(brief)}\n`);
for (const p of final) console.log(`${p.slot.padEnd(9)} ${p.id.padEnd(26)} ${p.cost.padEnd(6)} ${p.kind === "module" ? p.file : "embedded in " + (p.demos[0] || "?")}\n          ${p.desc.slice(0, 120)}\n          demo: ${p.demos.slice(0, 3).map((d) => `${SITE}/sites/${d}`).join("  ") || "none"}\n`);
if (alt) console.log(`alt signature: ${alt.id} (${alt.demos.map((d) => `${SITE}/sites/${d}`).join(" ")})`);
