import type { Metadata } from "next";
import { Mona_Sans, Instrument_Serif, Playfair, Yellowtail } from "next/font/google";
import Site from "@/components/sites/castell/Site";
import "./castell.css";

const sans = Mona_Sans({ subsets: ["latin"], axes: ["wdth"], variable: "--cs-sans" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", variable: "--cs-serif" });
const wide = Playfair({ subsets: ["latin"], axes: ["wdth", "opsz"], variable: "--cs-wide" });
const script = Yellowtail({ subsets: ["latin"], weight: "400", variable: "--cs-script" });

export const metadata: Metadata = {
  title: "Rio Castell | Replica 27",
  description:
    "A fictional racing driver in the UI and motion of landonorris.com: a generated three.js helmet revealed over the driver's face by a liquid cursor trail on a living topographic field, a hero that shrinks into a green-toned print, a horizontal photo track that shifts colour, a hall of fame of code-painted helmets, lime sheet page transitions and a card ring for socials.",
};

export default function Page() {
  return (
    <div className={`${sans.variable} ${serif.variable} ${wide.variable} ${script.variable}`}>
      <Site />
    </div>
  );
}
