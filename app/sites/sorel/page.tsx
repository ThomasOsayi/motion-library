import type { Metadata } from "next";
import { Instrument_Serif, Mr_Dafoe, Lato } from "next/font/google";
import Site from "@/components/sites/sorel/Site";
import "./sorel.css";

// The reference sets headings in "Elegant" (a commercial display serif) and tags in Feminous Script; body copy is
// Lato. Instrument Serif stands in for Elegant, Mr Dafoe for the brush script, and Lato is the reference's own face.
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", variable: "--sr-serif" });
const script = Mr_Dafoe({ subsets: ["latin"], weight: "400", variable: "--sr-script" });
const sans = Lato({ subsets: ["latin"], weight: ["300", "400", "700"], variable: "--sr-sans" });

export const metadata: Metadata = {
  title: "Sorel | Motion Library replica",
  description:
    "A fictional solo kinesiologist, Aveline Sorel, in the invented village of Wrenmoor, in the layout and motion of melinegobet.fr: a pill loader that grows into the page behind a swallow, character-by-character statements over blurred watercolour flowers, an arch portrait that springs up, sessions for children, adults and animals on hills of colour, an orbit of rings behind torn-edge photos, a sticky ethics stack, a slider of sample notes and a Get in touch marquee bent along an arc over the olive footer.",
};

export default function Page() {
  return (
    <div className={`${serif.variable} ${script.variable} ${sans.variable}`}>
      <Site />
    </div>
  );
}
