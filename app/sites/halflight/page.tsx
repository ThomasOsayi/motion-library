import type { Metadata } from "next";
import { Instrument_Serif, Familjen_Grotesk } from "next/font/google";
import Site from "@/components/sites/halflight/Site";
import "./halflight.css";

const serif = Instrument_Serif({ subsets: ["latin"], weight: ["400"], style: ["normal", "italic"], variable: "--hl-serif" });
const sans = Familjen_Grotesk({ subsets: ["latin"], weight: ["400", "700"], variable: "--hl-sans" });

export const metadata: Metadata = {
  title: "Half / Light, residences | Motion Library replica",
  description:
    "A fictional architecture studio in the UI and motion of Still/Form: a sticky hero the page slides over, a room card that widens as it arrives, a brand marquee with a photo that grows to fill the screen, a pinned three.js walk around a procedural house in seven chapters, words that come through the clouds and a sticky room gallery.",
};

export default function Page() {
  return (
    <div className={`${serif.variable} ${sans.variable}`}>
      <Site />
    </div>
  );
}
