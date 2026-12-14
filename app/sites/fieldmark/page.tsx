import type { Metadata } from "next";
import { Archivo, DM_Sans } from "next/font/google";
import Site from "@/components/sites/fieldmark/Site";
import "./fieldmark.css";

// Druk Wide Bold (display caps) -> Archivo at width 125 and weight 900; Apercu Pro Medium / Bold -> DM Sans 500 / 700.
const display = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--fm-display" });
const sans = DM_Sans({ subsets: ["latin"], weight: ["500", "700"], variable: "--fm-sans" });

export const metadata: Metadata = {
  title: "Fieldmark | Motion Library replica",
  description:
    "A fictional builder of multisport courts and five-a-side pitches in the layout and motion of Agorespace (agorespace.com): huge expanded caps with line-drawn athletes, court lines that draw themselves, a photo strip that slides one tile to the centre and grows it into a full-width frame, floating explore-in-3D cards with a CSS 3D court, a striped mega menu, scattering value pills, a thrown card deck, tilted testimonial cards and a ball pit you can stir.",
};

export default function Page() {
  return (
    <div className={`${display.variable} ${sans.variable}`}>
      <Site />
    </div>
  );
}
