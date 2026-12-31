import type { Metadata } from "next";
import { Roboto_Flex, Yellowtail } from "next/font/google";
import Site from "@/components/sites/rewind/Site";
import "./rewind.css";

// The reference sets everything in Roboto Flex (its own face, loaded from Google Fonts): condensed to wdth 33 at
// weight 535 for the poster type and widened to wdth 151 for labels, so it is used here as is. Yellowtail stands in
// for the hand-lettered script of a retro badge (the reference's badge is artwork, ours is drawn in SVG).
const sans = Roboto_Flex({ subsets: ["latin"], weight: "variable", axes: ["wdth", "opsz", "GRAD"], variable: "--rw-sans" });
const script = Yellowtail({ subsets: ["latin"], weight: "400", variable: "--rw-script" });

export const metadata: Metadata = {
  title: "Fieldday Rewind | Motion Library replica",
  description:
    "A fictional sportswear label's 80s and 90s capsule drop in the layout and motion of Decathlon Yestalgia (decathlonyestalgia.com): a 3:4 window that grows to full screen, Memphis stickers that fly in, spin and drift, extruded poster taglines, a ghetto blaster riding across the horizon, tilted photo cards, a product grid with clip reveals, a cassette and walkman menu, a swinging lookbook carousel, a trainer story and an accordion list of the whole capsule.",
};

export default function Page() {
  return (
    <div className={`${sans.variable} ${script.variable}`}>
      <Site />
    </div>
  );
}
