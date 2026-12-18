import type { Metadata } from "next";
import { Geist_Mono, JetBrains_Mono } from "next/font/google";
import Site from "@/components/sites/nodewell/Site";
import "./nodewell.css";

// The reference's own pairing: Geist Mono (display, 700/800) and JetBrains Mono (body, 300 to 500).
const display = Geist_Mono({ subsets: ["latin"], weight: ["500", "700", "800"], variable: "--nw-display" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], style: ["normal", "italic"], variable: "--nw-mono" });

export const metadata: Metadata = {
  title: "Nodewell IT | Motion Library replica",
  description:
    "A fictional managed IT partner for small offices in the layout and motion of WeEvolveIT (weevolveit.com): a 000% phase loader, a dotted three.js globe that assembles from the screen edges and draws arcs out of the office, drifting sample quote cards, an ink splash that floods the page white, a pinned five-step routine with giant words and ghost numerals that darkens as it goes, a check-up prompt with scrambling problems and a mono footer with live clocks.",
};

export default function Page() {
  return (
    <div className={`${display.variable} ${mono.variable}`}>
      <Site />
    </div>
  );
}
