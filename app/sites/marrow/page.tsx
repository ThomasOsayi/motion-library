import type { Metadata } from "next";
import { Anton, Permanent_Marker, Space_Mono } from "next/font/google";
import Site from "@/components/sites/marrow/Site";
import "./marrow.css";

// The reference sets its caps in a condensed grotesque display face, its first title word in a rough brush
// lettering (Manticore) and its labels in Space Mono. Anton stands in for the display face and Permanent Marker
// for the brush word.
const display = Anton({ subsets: ["latin"], weight: "400", variable: "--mf-display" });
const brush = Permanent_Marker({ subsets: ["latin"], weight: "400", variable: "--mf-brush" });
const mono = Space_Mono({ subsets: ["latin"], weight: "400", variable: "--mf-mono" });

export const metadata: Metadata = {
  title: "Haunted Marrow Flats | Motion Library replica",
  description:
    "A fictional ghost and lights-in-the-sky walking tour in the layout and motion of Haunted Boulder City (hauntedbouldercity.com): a mist loader that parts, drifting fog banks on every seam, a cursor flashlight, a decoding facts strip, pinned case files with mist crossings, an oversized index over a crossfading photo backdrop with a glitch on the Ghost Meter, and a spirit that crosses the ticket call to action.",
};

export default function Page() {
  return (
    <div className={`${display.variable} ${brush.variable} ${mono.variable}`}>
      <Site />
    </div>
  );
}
