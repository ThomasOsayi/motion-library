import type { Metadata } from "next";
import { Archivo, Barlow_Condensed, Source_Sans_3, Caveat_Brush } from "next/font/google";
import Site from "@/components/sites/picaro/Site";
import "./picaro.css";

const wide = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--pc-wide" });
const cond = Barlow_Condensed({ subsets: ["latin"], weight: ["800", "900"], variable: "--pc-cond" });
const sans = Source_Sans_3({ subsets: ["latin"], weight: ["400", "600", "700"], variable: "--pc-sans" });
const scr = Caveat_Brush({ subsets: ["latin"], weight: ["400"], variable: "--pc-scr" });

export const metadata: Metadata = {
  title: "Pícaro, tapas bar | Motion Library replica",
  description:
    "A fictional tapas bar in the UI and motion of Tòpas: colour stripes that part around a stamped logo, tilted ribbons that run opposite ways, a dictionary card with a hand-drawn line, a pinned pincho that builds itself layer by layer with a bouncing drop before a cazuela slides in, and a sideways run of tilted plate cards.",
};

export default function Page() {
  return (
    <div className={`${wide.variable} ${cond.variable} ${sans.variable} ${scr.variable}`}>
      <Site />
    </div>
  );
}
