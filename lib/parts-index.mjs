// Parts index: one structured record per reusable part, built from PATTERNS.md (the catalog),
// lib/patterns/* (extracted modules, read from their header comments) and the replicas that use them.
// Read by the Parts Bin room (app/parts) and written to PARTS.json by `npm run index` for the orchestrator.
import fs from "fs";
import path from "path";

const ROLE_OF_GROUP = {
  "Backgrounds and heroes": "signature",
  "Scroll sections": "section",
  Text: "type",
  Cursors: "micro",
  "Navigation and chrome": "chrome",
};

// coarse industry and mood tags, matched against the catalog's "good for" column and the module comment
const INDUSTRY = {
  food: /restaurant|food|bakery|coffee|café|cafe|bar\b|drink|menu|wine/i,
  local: /local|clinic|dental|med ?spa|salon|spa|therap|health|vet|roof|hvac|clean|moving|builder|landscap|car wash|nail|trades?/i,
  hospitality: /hotel|stay|travel|hospitality|property|real estate|resort/i,
  commerce: /dtc|e-?commerce|shop|store|product|retail|fashion|jewel|eyewear|supplement|pet/i,
  software: /saas|software|app\b|developer|fintech|finance|insurance|b2b|platform|ai\b/i,
  luxury: /luxury|automotive|watch|premium|architecture/i,
  culture: /museum|gallery|charity|foundation|non-?profit|portfolio|studio|agency|culture|education|event/i,
};
const MOOD = {
  calm: /calm|quiet|soft|gentle|slow|breath|serene|wellness/i,
  playful: /playful|bounc|pop|spring|wobble|loud|sticker|doodle|elastic|confetti/i,
  editorial: /editorial|serif|magazine|collage|typograph/i,
  bold: /giant|huge|loud|bold|wordmark|chunky|massive/i,
  technical: /grid|data|dashboard|chart|terminal|code|wire|dot/i,
  luxe: /luxury|gold|premium|cinematic|film/i,
};

const tagsFrom = (text, map) => Object.entries(map).filter(([, re]) => re.test(text)).map(([k]) => k);

function costOf(s) {
  const t = (s || "").toLowerCase();
  if (/heavy|webgl|three|shader|gpu/.test(t)) return "heavy";
  if (/medium|canvas|blur/.test(t)) return "medium";
  return "light";
}

function readCatalog(root) {
  let md = "";
  try { md = fs.readFileSync(path.join(root, "PATTERNS.md"), "utf8"); } catch { return []; }
  const out = [];
  let group = "";
  for (const line of md.split("\n")) {
    const h = line.match(/^## (.+)/);
    if (h) { group = /rules/i.test(h[1]) ? "" : h[1].trim(); continue; }
    if (!group || !line.startsWith("| ") || line.startsWith("| id") || line.startsWith("|---")) continue;
    const c = line.split("|").slice(1, -1).map((x) => x.trim());
    if (!c[0] || !/^[a-z0-9-]+$/.test(c[0])) continue;
    const [id, desc = "", goodFor = "", cost = "", mobile = "", where = "", demo = ""] = c;
    const file = (where.match(/`([^`]+)`/) || [])[1] || "";
    out.push({ id, group, role: ROLE_OF_GROUP[group] || "section", desc: desc.replace(/`/g, ""), goodFor, costNote: cost, cost: costOf(cost), mobile, file, demos: demo.split(/[,\s]+/).map((d) => d.replace(/[^a-z0-9-]/g, "")).filter(Boolean) });
  }
  return out;
}

function readModules(root) {
  const dir = path.join(root, "lib/patterns");
  let files = [];
  try { files = fs.readdirSync(dir).filter((f) => /\.(ts|tsx)$/.test(f)); } catch { return []; }
  return files.map((f) => {
    const src = fs.readFileSync(path.join(dir, f), "utf8");
    const head = (src.match(/^\/\*([\s\S]*?)\*\//) || [, ""])[1].replace(/^\s*\*?\s?/gm, "").trim();
    const lines = head.split("\n");
    const summary = lines.slice(0, lines.findIndex((l, i) => i > 0 && !l.trim()) > 0 ? lines.findIndex((l, i) => i > 0 && !l.trim()) : 4).join(" ").replace(/^Pattern:\s*[a-z0-9-]+\s*\(see PATTERNS\.md\)\.?\s*/i, "").replace(/\s+/g, " ").trim();
    const usage = lines.slice(lines.findIndex((l, i) => i > 0 && !l.trim()) + 1).join("\n").trim();
    const exports = [...src.matchAll(/export (?:default )?(?:function|const|class) ([A-Za-z0-9_]+)/g)].map((m) => m[1]);
    const needs = (head.match(/Needs ([^.]+)\./) || [, ""])[1];
    return { file: `lib/patterns/${f}`, id: f.replace(/\.(ts|tsx)$/, ""), summary, usage: usage.slice(0, 600), exports, needs, lines: src.split("\n").length };
  });
}

function usedBy(root, files) {
  const used = Object.fromEntries(files.map((f) => [f, []]));
  const sites = path.join(root, "components/sites");
  let slugs = [];
  try { slugs = fs.readdirSync(sites); } catch { return used; }
  for (const slug of slugs) {
    let src = "";
    try { src = fs.readdirSync(path.join(sites, slug)).filter((f) => /\.tsx?$/.test(f)).map((f) => fs.readFileSync(path.join(sites, slug, f), "utf8")).join("\n"); } catch { continue; }
    for (const f of files) { const base = f.replace(/^lib\//, "").replace(/\.(ts|tsx)$/, ""); if (src.includes(`@/lib/${base}"`) || src.includes(`@/lib/${base}'`)) used[f].push(slug); }
  }
  return used;
}

/** Build the full parts list. Each part: { id, kind: "module"|"embedded", role, group, desc, usage, cost, mobile, file, demos, industries, moods, exports } */
export function buildParts(root = process.cwd()) {
  const catalog = readCatalog(root);
  const modules = readModules(root);
  const used = usedBy(root, modules.map((m) => m.file));
  const byFile = Object.fromEntries(catalog.filter((c) => c.file.startsWith("lib/")).map((c) => [c.file, c]));
  const parts = [];
  const seen = new Set();
  for (const m of modules) {
    const c = byFile[m.file] || catalog.find((x) => x.id === m.id);
    if (c) seen.add(c.id);
    const text = `${c?.goodFor || ""} ${c?.desc || ""} ${m.summary}`;
    parts.push({ id: c?.id || m.id, kind: "module", role: c?.role || "section", group: c?.group || "Unfiled", desc: c?.desc || m.summary, summary: m.summary, usage: m.usage, cost: c ? c.cost : costOf(m.needs), costNote: c?.costNote || m.needs, mobile: c?.mobile || "", file: m.file, demos: [...new Set([...(c?.demos || []), ...used[m.file]])], usedBy: used[m.file], exports: m.exports, industries: tagsFrom(text, INDUSTRY), moods: tagsFrom(text, MOOD), lines: m.lines });
  }
  for (const c of catalog) {
    if (seen.has(c.id) || parts.some((p) => p.id === c.id)) continue;
    const text = `${c.goodFor} ${c.desc}`;
    parts.push({ id: c.id, kind: "embedded", role: c.role, group: c.group, desc: c.desc, summary: c.desc, usage: "", cost: c.cost, costNote: c.costNote, mobile: c.mobile, file: c.file, demos: c.demos, usedBy: c.demos, exports: [], industries: tagsFrom(text, INDUSTRY), moods: tagsFrom(text, MOOD), lines: 0 });
  }
  let slugs = new Set();
  try { slugs = new Set(fs.readdirSync(path.join(root, "components/sites"))); } catch { /* no sites */ }
  for (const p of parts) { p.demos = p.demos.filter((d) => slugs.has(d)); p.usedBy = p.usedBy.filter((d) => slugs.has(d)); }
  return parts.sort((a, b) => a.role.localeCompare(b.role) || a.id.localeCompare(b.id));
}
