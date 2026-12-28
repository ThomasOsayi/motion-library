import type { Metadata } from "next";
import { Figtree, Cormorant_Garamond, Bebas_Neue } from "next/font/google";
import Site from "@/components/sites/garance/Site";
import "./garance.css";

// The reference sets everything in Laca (a soft humanist sans, book / medium / semibold), its tags in
// Cormorant Garamond italic and its footer wordmark as a condensed caps image. Figtree stands in for Laca and
// Bebas Neue for the condensed wordmark.
const sans = Figtree({ subsets: ["latin"], weight: ["300", "400", "500", "600"], variable: "--gr-sans" });
const serif = Cormorant_Garamond({ subsets: ["latin"], weight: "500", style: "italic", variable: "--gr-serif" });
const cond = Bebas_Neue({ subsets: ["latin"], weight: "400", variable: "--gr-cond" });

export const metadata: Metadata = {
  title: "Les Garances | Motion Library replica",
  description:
    "A fictional family holiday home in the layout and motion of Vakantiehuis Coquelicots (coquelicots.nl): a fixed hero the page scrolls up over, cloud-edged colour sections, a pill portrait and blob photos on parallax, a gooey snake cursor that snaps onto round arrows, a looping review pile, and a Friday-to-Friday stay calendar with a three-step request flow.",
};

export default function Page() {
  return (
    <div className={`${sans.variable} ${serif.variable} ${cond.variable}`}>
      <Site />
    </div>
  );
}
