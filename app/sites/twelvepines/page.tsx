import type { Metadata } from "next";
import { Newsreader } from "next/font/google";
import Site from "@/components/sites/twelvepines/Site";
import "./twelvepines.css";

// The reference sets everything in 205TF Exposure (a soft text serif, one weight). Newsreader 400 stands in.
const serif = Newsreader({ subsets: ["latin"], weight: "400", variable: "--tp-serif" });

export const metadata: Metadata = {
  title: "Twelve Pines | Motion Library replica",
  description:
    "A fictional student apartment community in the layout and motion of 21Oaks (21oaks.org): a hero whose next photo grows out of a circle on the right with hover zones, tooltips and a lamp brightness slider, a pinned gallery that gathers and scatters around a growing centre photo, a pinned wobbling floor plan track, scribble underlines, distance bars, an amenities slider, sticky how it works cards, ring-timed quotes and an accordion FAQ.",
};

export default function Page() {
  return (
    <div className={serif.variable}>
      <Site />
    </div>
  );
}
