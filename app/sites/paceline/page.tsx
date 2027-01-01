import type { Metadata } from "next";
import { Figtree, JetBrains_Mono, Sacramento, Mrs_Saint_Delafield } from "next/font/google";
import Site from "@/components/sites/paceline/Site";
import "./paceline.css";

// The reference sets everything in its own variable sans at weight 500 / 600 with a narrow mono for labels.
// Figtree (variable) stands in for the sans, JetBrains Mono for the mono, Sacramento for the monoline script
// lettering (the reference's lettering is artwork; ours is a font revealed by a drawn centreline) and
// Mrs Saint Delafield for the founder's signature.
const sans = Figtree({ subsets: ["latin"], weight: "variable", variable: "--pl-sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400"], variable: "--pl-mono" });
const script = Sacramento({ subsets: ["latin"], weight: "400", variable: "--pl-script" });
const sign = Mrs_Saint_Delafield({ subsets: ["latin"], weight: "400", variable: "--pl-sign" });

export const metadata: Metadata = {
  title: "Paceline Run Club | Motion Library replica",
  description:
    "A fictional social running club in the layout and motion of day one Run (day1-run.webflow.io): a blur-swap loader, a dusk hero whose headline, nav, signature and next-run bar sharpen out of blur while the script lettering writes itself, run cards with drawn routes that glow on hover, an endless draggable calendar, scribble-painted buttons, hand-drawn nav underlines, a category slider with dropping letters and a blurred Ready? sign-off.",
};

export default function Page() {
  return (
    <div className={`${sans.variable} ${mono.variable} ${script.variable} ${sign.variable}`}>
      <Site />
    </div>
  );
}
