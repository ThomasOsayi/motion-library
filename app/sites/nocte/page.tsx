import type { Metadata } from "next";
import { Schibsted_Grotesk, Archivo } from "next/font/google";
import Site from "@/components/sites/nocte/Site";
import "./nocte.css";

// The reference sets everything in Akzidenz-Grotesk 400 / 500 / 700; Schibsted Grotesk stands in at the same
// weights one step up, 400 / 600 / 800, which match Akzidenz Medium in width and colour (with its italic for the manifesto). The extended bold logotype is set in Archivo at a wide width.
const sans = Schibsted_Grotesk({ subsets: ["latin"], weight: ["400", "600", "800"], style: ["normal", "italic"], variable: "--nc-sans" });
const wide = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--nc-wide" });

export const metadata: Metadata = {
  title: "Nocte Parfums | Motion Library replica",
  description:
    "A fictional fragrance, perfume oil and candle shop in the layout and interactions of OMR Beauty (omrbeauty.com): a rotating announcement bar, a sticky header that is clear over the hero, turns white on hover and past the hero and hides on scroll down, giant grotesk caps, a mixed weight manifesto, a split product spotlight, teaser panels with play controls, product rows whose cards swap to a second photo on hover, an arrow rail, tiles whose ink panel rises on hover, a cart drawer, search sheet, phone menu and a fitted footer wordmark.",
};

export default function Page() {
  return (
    <div className={`${sans.variable} ${wide.variable}`}>
      <Site />
    </div>
  );
}
