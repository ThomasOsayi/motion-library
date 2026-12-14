import type { Metadata } from "next";
import { Bricolage_Grotesque, Figtree, Gochi_Hand, Shantell_Sans, DM_Serif_Display } from "next/font/google";
import Site from "@/components/sites/dogear/Site";
import "./dogear.css";

// Champ (display) -> Bricolage Grotesque 800 with its width axis; Degular -> Figtree 600/700;
// Hello Organichand -> Gochi Hand; the hover script for genres -> Shantell Sans 800; the box line -> DM Serif Display.
const display = Bricolage_Grotesque({ subsets: ["latin"], axes: ["wdth", "opsz"], variable: "--dg-display" });
const sans = Figtree({ subsets: ["latin"], weight: ["500", "600", "700", "800"], variable: "--dg-sans" });
const hand = Gochi_Hand({ subsets: ["latin"], weight: "400", variable: "--dg-hand" });
const script = Shantell_Sans({ subsets: ["latin"], weight: ["800"], style: ["italic"], variable: "--dg-script" });
const serif = DM_Serif_Display({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--dg-serif" });

export const metadata: Metadata = {
  title: "Dogear Book Club | Motion Library replica",
  description:
    "A fictional book subscription club in the layout and motion of Aardvark Book Club (aardvarkbookclub.com): a breathing yellow colour-field hero with a floating CSS 3D hardcover, jelly pill buttons, a tilted book-card rail with dog ears, a pink How it works hand of cards that straighten under the pointer, a scroll-scrubbed mailer box that opens, genres that swap to a script with pop-out covers, knockable benefit stickers and a curved gift headline.",
};

export default function Page() {
  return (
    <div className={`${display.variable} ${sans.variable} ${hand.variable} ${script.variable} ${serif.variable}`}>
      <Site />
    </div>
  );
}
