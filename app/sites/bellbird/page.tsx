import type { Metadata } from "next";
import { Bebas_Neue, Montserrat } from "next/font/google";
import Site from "@/components/sites/bellbird/Site";
import "./bellbird.css";

const disp = Bebas_Neue({ subsets: ["latin"], weight: ["400"], variable: "--bb-disp" });
const sans = Montserrat({ subsets: ["latin"], weight: ["400", "500", "600", "800"], variable: "--bb-sans" });

export const metadata: Metadata = {
  title: "Club Bellbird | Motion Library replica",
  description:
    "Fictional community club rebuilt 1:1 in the UI and motion of Club Charlestown: a two-tier sticky header, an inset hero card with an oval sister-venue badge, a word band that speeds up with scroll, arch and quarter-round photos opening upward, a snapping events carousel with dots, a pill call-to-action that widens and a staggered photo strip.",
};

export default function Page() {
  const v = { ["--bb-disp" as string]: disp.style.fontFamily, ["--bb-sans" as string]: sans.style.fontFamily };
  return (
    <div className={`${disp.variable} ${sans.variable}`} style={v}>
      <Site />
    </div>
  );
}
