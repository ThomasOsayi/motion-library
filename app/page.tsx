import fs from "fs";
import path from "path";
import { REPLICAS } from "@/lib/library";
import LibraryIndex, { type PatternRef } from "@/components/library/Index";
import "./library.css";

// The index reads PATTERNS.md at build time, so the pattern orbit and counts grow with the catalog.
function readPatterns(): { patterns: PatternRef[]; groups: { name: string; count: number }[] } {
  let md = "";
  try { md = fs.readFileSync(path.join(process.cwd(), "PATTERNS.md"), "utf8"); } catch { return { patterns: [], groups: [] }; }
  const slugs = new Set(REPLICAS.map((r) => r.slug));
  const patterns: PatternRef[] = [];
  const groups: { name: string; count: number }[] = [];
  let group = "";
  for (const line of md.split("\n")) {
    const h = line.match(/^## (.+)/);
    if (h) { group = h[1].trim(); if (!/rules/i.test(group)) groups.push({ name: group, count: 0 }); continue; }
    if (!line.startsWith("| ") || line.startsWith("| id") || line.startsWith("|---")) continue;
    const cells = line.split("|").slice(1, -1).map((c) => c.trim());
    const id = cells[0];
    if (!id || !/^[a-z0-9-]+$/.test(id)) continue;
    const demoWord = (cells[cells.length - 1] || "").split(/[\s(`]/)[0].toLowerCase();
    patterns.push({ id, name: cells[1] || id, demo: slugs.has(demoWord) ? demoWord : null });
    if (groups.length) groups[groups.length - 1].count++;
  }
  return { patterns, groups: groups.filter((g) => g.count > 0) };
}

export default function Library() {
  const { patterns, groups } = readPatterns();
  return <LibraryIndex replicas={REPLICAS} patterns={patterns} groups={groups} />;
}
