import type { Metadata } from "next";
import { Cormorant, Figtree, Lexend_Exa } from "next/font/google";
import Site from "@/components/sites/larchmere/Site";
import "./larchmere.css";

const serif = Cormorant({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--lm-serif" });
const sans = Figtree({ subsets: ["latin"], weight: ["400", "500"], variable: "--lm-sans" });
const mark = Lexend_Exa({ subsets: ["latin"], weight: ["400", "500"], variable: "--lm-mark" });

export const metadata: Metadata = {
  title: "Larchmere | Motion Library replica",
  description:
    "A fictional timber homes builder in the UI and motion of Kozowood: an Enter gate whose photo shrinks into the right half of a tan hero, a frosted project card slider with timed progress bars, a monogram window that opens into a full-frame photo, serif lines that fill in as they scroll, two counter-sliding photo rows, image brand cards, a scaling inspiration photo with a self-drawing sketch, article cards and a giant wordmark footer.",
};

export default function Page() {
  return (
    <div className={`${serif.variable} ${sans.variable} ${mark.variable}`}>
      <Site />
    </div>
  );
}
