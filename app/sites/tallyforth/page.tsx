import type { Metadata } from "next";
import { Geist, Schibsted_Grotesk } from "next/font/google";
import Site from "@/components/sites/tallyforth/Site";
import "./tallyforth.css";

// The reference sets copy in a grotesk (Schibsted Grotesk, self-hosted) and its logo in AtAero, a flat-ended
// geometric. Schibsted Grotesk from Google Fonts stands in for the copy and Geist for the wordmark.
const sans = Schibsted_Grotesk({ subsets: ["latin"], weight: ["400", "500"], style: ["normal", "italic"], variable: "--tf-sans" });
const display = Geist({ subsets: ["latin"], weight: ["400"], variable: "--tf-display" });

export const metadata: Metadata = {
  title: "Tallyforth | Motion Library replica",
  description:
    "A fictional payroll, tax, accounts and legal advisory firm in the layout and motion of Sincro (sincro.es): a white Swiss grid with hairlines, a giant wordmark hero, a mega header with Company / Services drops over a blurred veil, corner-arrow tiles, a greyscale photo with a sticky journal card, a blue services grid over a tally mark that writes itself, counters over a dark photo, a caustic water card, a numbered column quote slider and a ruled footer.",
};

export default function Page() {
  return (
    <div className={`${sans.variable} ${display.variable}`}>
      <Site />
    </div>
  );
}
