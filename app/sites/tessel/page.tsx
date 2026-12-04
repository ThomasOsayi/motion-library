import type { Metadata } from "next";
import { DM_Mono, Doto, Michroma } from "next/font/google";
import Site from "@/components/sites/tessel/Site";
import "./tessel.css";

const mono = DM_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--ts-mono" });
const dot = Doto({ subsets: ["latin"], variable: "--ts-dot" });
const wide = Michroma({ subsets: ["latin"], weight: "400", variable: "--ts-wide" });

export const metadata: Metadata = {
  title: "Tessel | Replica 20",
  description:
    "A fictional advanced composites manufacturer in the UI and motion of icomat.co.uk: a generated brushed metal sheet hero in three.js, corner-marked fibre diagrams, a composite part floating in a technical grid with callout chips that track it, words that ink in on scroll, a pinned end-to-end production strip, customer cards on a rising blue light and an industries card that opens to full bleed.",
};

export default function Page() {
  return (
    <div className={`${mono.variable} ${dot.variable} ${wide.variable}`}>
      <Site />
    </div>
  );
}
