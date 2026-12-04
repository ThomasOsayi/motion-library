import type { Metadata } from "next";
import { Bowlby_One, Anton, Manrope } from "next/font/google";
import Site from "@/components/sites/voltbun/Site";
import "./voltbun.css";

const head = Bowlby_One({ subsets: ["latin"], weight: "400", variable: "--vb-head" });
const cond = Anton({ subsets: ["latin"], weight: "400", variable: "--vb-cond" });
const sans = Manrope({ subsets: ["latin"], weight: ["500", "600", "700", "800"], variable: "--vb-sans" });

export const metadata: Metadata = {
  title: "Voltbun, smash burgers | Motion Library replica",
  description:
    "A fictional smash burger chain in the UI and motion of Thunderbuns: an order marquee, a crossfading hero under flickering lightning strokes, tilted pink stickers, a pin map, a swinging award badge, fanned video cards, a pinned sideways menu of burger cards, parallax photo columns and jagged cream and lime edges.",
};

export default function Page() {
  return (
    <div className={`${head.variable} ${cond.variable} ${sans.variable}`}>
      <Site />
    </div>
  );
}
