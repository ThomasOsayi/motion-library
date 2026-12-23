import type { Metadata } from "next";
import { Mona_Sans, Newsreader, Noto_Serif_Display } from "next/font/google";
import Site from "@/components/sites/groundwork/Site";
import "./groundwork.css";

// Mona Sans is the reference's own sans (open source); Serrif stood in by Newsreader,
// Serrif Compressed by Noto Serif Display on its width axis (62.5%).
const sans = Mona_Sans({ subsets: ["latin"], axes: ["wdth"], variable: "--gw-sans" });
const serif = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"], variable: "--gw-serif" });
const comp = Noto_Serif_Display({ subsets: ["latin"], style: ["normal", "italic"], axes: ["wdth"], variable: "--gw-comp" });

export const metadata: Metadata = {
  title: "Where Belonging Finds Ground | Fernhill Trust | Motion Library replica",
  description:
    "A fictional foundation's research report in the layout and motion of Where Opportunity Takes Root (opportunity.waltonfamilyfoundation.org): a stacked compressed serif title whose photo collage assembles along a curve and scatters down it, a pinned ring of photos that turns half a turn, a cinematic run of full-screen slides with scroll-drawn figure chips, chapter waypoints, figure cards, dark programme lists, a quote collage, a chapter counter pill and a menu panel. All figures are invented sample data.",
};

export default function Page() {
  return (
    <div className={`${sans.variable} ${serif.variable} ${comp.variable}`}>
      <Site />
    </div>
  );
}
