import type { Metadata } from "next";
import { Commissioner, Hanken_Grotesk, Archivo } from "next/font/google";
import Site from "@/components/sites/lumen/Site";
import "./lumen.css";

// Headings: ABC Arizona Flare Light on the reference -> Commissioner with its flare axis (FLAR) and slant for italics.
// Body: ABC Room -> Hanken Grotesk. Extended caps: ABC Room Extended -> Archivo at width 125.
const head = Commissioner({ subsets: ["latin"], weight: "variable", axes: ["FLAR", "slnt"], variable: "--lm-head" });
const body = Hanken_Grotesk({ subsets: ["latin"], weight: ["300", "400", "500"], variable: "--lm-body-f" });
const wide = Archivo({ subsets: ["latin"], weight: "variable", axes: ["wdth"], variable: "--lm-wide" });

export const metadata: Metadata = {
  title: "Lumen Folio | Motion Library replica",
  description:
    "A fictional calm reading tablet in the layout and motion of the Daylight launch page: a tablet on a grass field that changes finish as the hero scrolls, a statement typed in 3D characters, a sticky horizontal run under dappled window light that turns to sunset, an amber screen that pulls back into a glowing tablet, a testimonial wall of labelled samples whose title splits apart, and a glass pill nav with an addon panel.",
};

export default function Page() {
  return (
    <div className={`${head.variable} ${body.variable} ${wide.variable}`}>
      <Site />
    </div>
  );
}
