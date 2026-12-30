import type { Metadata } from "next";
import { DM_Sans, Ms_Madi } from "next/font/google";
import Site from "@/components/sites/aubeline/Site";
import "./aubeline.css";

// The reference sets everything in Apercu Pro (commercial) with a thin signature script, Priscilla Cat, for the accent
// lines. DM Sans stands in for Apercu and Ms Madi, a monoline signature script, for Priscilla Cat.
const sans = DM_Sans({ subsets: ["latin"], weight: ["300", "400", "500"], variable: "--au-sans" });
const script = Ms_Madi({ subsets: ["latin"], weight: ["400"], variable: "--au-script" });

export const metadata: Metadata = {
  title: "Aubeline | Motion Library replica",
  description:
    "A fictional linen label's coming-soon page in the layout and motion of LunaSol (lunasol-ts.webflow.io): one scrolling day whose fixed sky gradient walks from periwinkle sunrise through yellow morning, blue midday, coral golden hour and lilac dusk into a dark doorway night, a tick ruler timeline, drifting parallax photos, arrow and dot buttons, a sliding early access sheet and a generated ambient sound per chapter.",
};

export default function Page() {
  return (
    <div className={`${sans.variable} ${script.variable}`}>
      <Site />
    </div>
  );
}
