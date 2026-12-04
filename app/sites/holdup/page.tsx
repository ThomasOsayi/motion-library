import type { Metadata } from "next";
import { Anton, Caveat, Inter } from "next/font/google";
import Site from "@/components/sites/holdup/Site";
import "./holdup.css";

const heavy = Anton({ subsets: ["latin"], weight: "400", variable: "--hu-heavy" });
const hand = Caveat({ subsets: ["latin"], weight: ["400", "600"], variable: "--hu-hand" });
const sans = Inter({ subsets: ["latin"], weight: ["400", "600"], variable: "--hu-sans" });

export const metadata: Metadata = {
  title: "Hold Up! Tape Co. | Replica 34",
  description:
    "A fictional tape brand in the UI and motion of Sweet Tape: acid lime paper, a giant condensed headline over a crumpled green arc with a spinning roll, a scrapbook of taped photos and sticky notes that slap down on scroll, words riding a wavy band, a pinned giant word with product cards, a family of CSS tape rolls and a footer pile of rolls you can grab and throw.",
};

export default function Page() {
  return (
    <div className={`${heavy.variable} ${hand.variable} ${sans.variable}`}>
      <Site />
    </div>
  );
}
