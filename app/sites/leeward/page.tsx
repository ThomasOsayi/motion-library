import type { Metadata } from "next";
import { Inter_Tight, Archivo } from "next/font/google";
import Site from "@/components/sites/leeward/Site";
import "./leeward.css";

// Denim stood in by Inter Tight; Denim WD (wide caps) by Archivo on its width axis.
const sans = Inter_Tight({ subsets: ["latin"], weight: ["400", "500"], variable: "--lw-sans" });
const wide = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--lw-wide" });

export const metadata: Metadata = {
  title: "Leeward Yacht Group | Motion Library replica",
  description:
    "A fictional performance yacht brokerage in the layout and motion of Rapide Yacht Group (rapideyachtgroup.com): a nautical chart overlay of dashed depth contours and grid lines, coordinate captions, statements that ink in letter by letter, pinned listings that wipe from yacht to yacht over a tick ruler with a spec sheet and a lime view-all rail, lime wipe service rows, a clients' journey slider, sample reviews, a FAQ accordion, a fill-in-the-blanks enquiry sentence and a helm that turns with the page.",
};

export default function Page() {
  return (
    <div className={`${sans.variable} ${wide.variable}`}>
      <Site />
    </div>
  );
}
