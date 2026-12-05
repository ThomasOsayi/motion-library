import type { Metadata } from "next";
import { Unbounded, Figtree } from "next/font/google";
import Site from "@/components/sites/puddle/Site";
import "./puddle.css";

const disp = Unbounded({ subsets: ["latin"], weight: ["700", "800", "900"], variable: "--pd-disp" });
const sans = Figtree({ subsets: ["latin"], weight: ["400", "700"], variable: "--pd-sans" });

export const metadata: Metadata = {
  title: "Puddle Pup Club | Motion Library replica",
  description:
    "Fictional dog grooming brand rebuilt 1:1 in the UI of Dirty Dog Beauty Club: a loud cyan and pink pet store with a bottle flipping into the hero over a photo, an elastic wave, a pinned ingredient storm where drawn coconuts, aloe, flowers and apples fly past a spinning bottle at different depths, colour-washed product cards, starburst photo frames, chunky yellow cards and a gradient social wall with floating tilted cards and twinkling sparkles.",
};

export default function Page() {
  const v = { ["--pd-disp" as string]: disp.style.fontFamily, ["--pd-sans" as string]: sans.style.fontFamily };
  return (
    <div className={`${disp.variable} ${sans.variable}`} style={v}>
      <Site />
    </div>
  );
}
