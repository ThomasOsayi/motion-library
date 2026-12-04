import type { Metadata } from "next";
import { Inter_Tight, Inter } from "next/font/google";
import Site from "@/components/sites/baseline/Site";
import "./baseline.css";

const display = Inter_Tight({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--bl-display" });
const text = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--bl-text" });

export const metadata: Metadata = {
  title: "Baseline Method, strength and mind coach | Motion Library replica",
  description:
    "A fictional local coach in the UI and motion of Reconnect Method: a monogram drawn as running-track lanes over a black and white hero, bars that grow from the edge, a program index with photos that slide in as bands, a three-step program quiz, a sticky four-stage process with progress bars, a word-by-word quote, prices, journal, a booking widget and FAQ.",
};

export default function Page() {
  return (
    <div className={`${display.variable} ${text.variable}`}>
      <Site />
    </div>
  );
}
