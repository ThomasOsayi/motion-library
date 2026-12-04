import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import Site from "@/components/sites/vesper/Site";
import "./vesper.css";

const serif = Playfair_Display({ subsets: ["latin"], weight: ["400", "500", "700"], style: ["normal", "italic"], variable: "--vs-serif" });
const sans = Inter({ subsets: ["latin"], weight: ["400", "600"], variable: "--vs-sans" });

export const metadata: Metadata = {
  title: "Vesper Tattoo, Hackney | Motion Library replica",
  description:
    "Fictional bespoke tattoo studio rebuilt 1:1 in the UI and motion of Sonder: a pink hero where the cursor leaves a trail of hand-drawn flash, a green ethos card with drifting photos, a pinned list of values rolling one word at a time, a giant italic marquee, stacking artist cards, fanned tarot cards, style rows that reveal work on hover, a spinning card, a labour of love wall of placeholder review cards, an FAQ accordion, expanding work strips and a pink gradient wordmark footer.",
};

export default function Page() {
  return (
    <div className={`${serif.variable} ${sans.variable}`}>
      <Site />
    </div>
  );
}
