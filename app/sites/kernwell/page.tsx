import type { Metadata } from "next";
import "@fontsource/uncut-sans/400.css";
import "@fontsource/uncut-sans/500.css";
import "@fontsource/uncut-sans/600.css";
import {
  Fraunces, Archivo, Bricolage_Grotesque, Fredoka, Familjen_Grotesk, Inter_Tight, Schibsted_Grotesk, Syne,
  Young_Serif, Instrument_Serif, Newsreader, JetBrains_Mono, Pinyon_Script,
} from "next/font/google";
import Site from "@/components/sites/kernwell/Site";
import "./kernwell.css";

// UI face: Neue Montreal on the reference -> Uncut Sans (open source, same calm grotesk build).
// Specimens: every fictional family is set in an open-source face from Google Fonts.
const fraunces = Fraunces({ subsets: ["latin"], weight: "variable", style: ["normal", "italic"], variable: "--kw-fraunces", axes: ["opsz", "SOFT"] });
const archivo = Archivo({ subsets: ["latin"], weight: "variable", variable: "--kw-archivo" });
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], weight: "variable", variable: "--kw-bricolage" });
const fredoka = Fredoka({ subsets: ["latin"], weight: "variable", variable: "--kw-fredoka" });
const familjen = Familjen_Grotesk({ subsets: ["latin"], weight: "variable", variable: "--kw-familjen" });
const intertight = Inter_Tight({ subsets: ["latin"], weight: "variable", variable: "--kw-intertight" });
const schibsted = Schibsted_Grotesk({ subsets: ["latin"], weight: "variable", variable: "--kw-schibsted" });
const syne = Syne({ subsets: ["latin"], weight: "variable", variable: "--kw-syne" });
const youngserif = Young_Serif({ subsets: ["latin"], weight: "400", variable: "--kw-youngserif" });
const instrument = Instrument_Serif({ subsets: ["latin"], weight: "400", variable: "--kw-instrument" });
const newsreader = Newsreader({ subsets: ["latin"], weight: "variable", variable: "--kw-newsreader" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], weight: "variable", variable: "--kw-jetbrains" });
const pinyon = Pinyon_Script({ subsets: ["latin"], weight: "400", variable: "--kw-pinyon" });

const VARS = [fraunces, archivo, bricolage, fredoka, familjen, intertight, schibsted, syne, youngserif, instrument, newsreader, jetbrains, pinyon]
  .map((f) => f.variable).join(" ");

export const metadata: Metadata = {
  title: "Kernwell Type Foundry | Motion Library replica",
  description:
    "A fictional type foundry store in the layout and motion of Pangram Pangram: rounded feature cards whose illustrated grounds drift inside their frames, specimen cards that turn black and swap Aa for a pangram on hover, a card / list view toggle, skew-up button labels, a frosted header copy that drops in, a drop-down black menu panel, centred peeking carousels, a studio wordmark marquee and a giant family index footer.",
};

export default function Page() {
  return (
    <div className={VARS}>
      <Site />
    </div>
  );
}
