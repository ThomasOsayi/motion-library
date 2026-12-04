import type { Metadata } from "next";
import { Instrument_Serif, DM_Sans } from "next/font/google";
import Site from "@/components/sites/hazel/Site";
import "./hazel.css";

const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--hz-serif" });
const sans = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--hz-sans" });

export const metadata: Metadata = {
  title: "Hazel's Hives, raw local honey | Motion Library replica",
  description:
    "A fictional honey farm in the UI and motion of Nettie's Bees: a hidden-cell game across the page, a hive mode dark theme, a pinned hive-to-home story with progress bars, a word-lit raw honey pour, a colour scale that refills a jar, a honey year chart with a live today line and dripping edge, a local map, events, a newsletter modal and a bee that follows the cursor.",
};

export default function Page() {
  return (
    <div className={`${serif.variable} ${sans.variable}`}>
      <Site />
    </div>
  );
}
