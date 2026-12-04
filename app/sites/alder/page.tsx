import type { Metadata } from "next";
import { Besley, Inter } from "next/font/google";
import Site from "@/components/sites/alder/Site";
import "./alder.css";

const serif = Besley({ subsets: ["latin"], style: ["normal", "italic"], variable: "--ar-serif" });
const sans = Inter({ subsets: ["latin"], variable: "--ar-sans" });

export const metadata: Metadata = {
  title: "Alder Ridge School | Replica 15",
  description:
    "A fictional grades 5 to 12 independent school in the UI and motion of overlake.org: forest green and cream, a crossfading hero slider, an illustrated map collage with a leaping fox, stat counters with a fox mascot rising from a disc, tabbed campus maps, arched program cards, a centred arch carousel, a sample student story with a listen button, sliding hover panels, a draggable photo marquee, a news slider and a mega menu.",
};

export default function Page() {
  return (
    <div className={`${serif.variable} ${sans.variable}`}>
      <Site />
    </div>
  );
}
