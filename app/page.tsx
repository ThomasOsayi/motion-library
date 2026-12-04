import fs from "fs";
import path from "path";
import { Courier_Prime, Oswald, Playfair_Display } from "next/font/google";
import { REPLICAS } from "@/lib/library";
import Shelf, { type PatternRef } from "@/components/library/Shelf";
import "./library.css";

const type = Courier_Prime({ subsets: ["latin"], weight: ["400", "700"], variable: "--ml-type" });
const cond = Oswald({ subsets: ["latin"], weight: ["400", "600"], variable: "--ml-cond" });
const display = Playfair_Display({ subsets: ["latin"], weight: ["400", "700", "900"], style: ["normal", "italic"], variable: "--ml-display" });

// The catalog is read from PATTERNS.md at build time, so the card catalog grows with the library.
function readPatterns(): PatternRef[] {
  let md = "";
  try { md = fs.readFileSync(path.join(process.cwd(), "PATTERNS.md"), "utf8"); } catch { return []; }
  const slugs = new Set(REPLICAS.map((r) => r.slug));
  const out: PatternRef[] = [];
  let group = "";
  for (const line of md.split("\n")) {
    const h = line.match(/^## (.+)/);
    if (h) { group = /rules/i.test(h[1]) ? "" : h[1].trim(); continue; }
    if (!group || !line.startsWith("| ") || line.startsWith("| id") || line.startsWith("|---")) continue;
    const c = line.split("|").slice(1, -1).map((x) => x.trim());
    if (!c[0] || !/^[a-z0-9-]+$/.test(c[0])) continue;
    const demoWord = (c[c.length - 1] || "").split(/[\s(`]/)[0].toLowerCase();
    out.push({ id: c[0], name: (c[1] || c[0]).replace(/`/g, ""), feel: c[2] || "", cost: c[3] || "", group, demo: slugs.has(demoWord) ? demoWord : null });
  }
  return out;
}

export default function Library() {
  return (
    <div className={`${type.variable} ${cond.variable} ${display.variable}`}>
      <Shelf replicas={REPLICAS} patterns={readPatterns()} />
    </div>
  );
}
