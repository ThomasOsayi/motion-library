import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Site from "@/components/sites/vitalo/Site";
import "./vitalo.css";

const sans = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--vt-sans" });

export const metadata: Metadata = {
  title: "Vitalo Health Coach | Motion Library replica",
  description:
    "Fictional health coaching app rebuilt 1:1 in the UI and motion of Bevel: a sky hero card with a drifting aurora and a phone and watch rising, a looping strip of member moments, metric cards with phones sliding up and rings filling, an orbit of record icons, a dark intelligence section with floating orbs and a sticky phone whose screen follows the card in view, a scroll-driven feature list, a privacy lock card, a parallax photo collage and a closing call to action.",
};

export default function Page() {
  const v = { ["--vt-sans" as string]: sans.style.fontFamily };
  return (
    <div className={sans.variable} style={v}>
      <Site />
    </div>
  );
}
