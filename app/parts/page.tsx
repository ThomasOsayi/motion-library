import type { Metadata } from "next";
import { Courier_Prime, Oswald, Playfair_Display } from "next/font/google";
import { REPLICAS } from "@/lib/library";
import { buildParts } from "@/lib/parts-index.mjs";
import PartsBin, { type Part } from "@/components/library/PartsBin";
import "../library.css";
import "./parts.css";

const type = Courier_Prime({ subsets: ["latin"], weight: ["400", "700"], variable: "--ml-type" });
const cond = Oswald({ subsets: ["latin"], weight: ["400", "600", "700"], variable: "--ml-cond" });
const display = Playfair_Display({ subsets: ["latin"], weight: ["400", "700", "900"], style: ["normal", "italic"], variable: "--ml-display" });

export const metadata: Metadata = {
  title: "The Parts Bin | Motion Library",
  description: "Every reusable part in the Motion Library, sorted into drawers by role, cost and state, with an orchestrator bench that pulls a parts list for a client brief.",
};

export default function Parts() {
  const parts = buildParts(process.cwd()) as Part[];
  const thumbs = Object.fromEntries(REPLICAS.map((r) => [r.slug, r.thumb]));
  return (
    <div className={`${type.variable} ${cond.variable} ${display.variable}`}>
      <PartsBin parts={parts} thumbs={thumbs} />
    </div>
  );
}
