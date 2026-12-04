import type { Metadata } from "next";
import { Oswald, Cormorant, Inter_Tight } from "next/font/google";
import Site from "@/components/sites/ninety/Site";
import "./ninety.css";

const cond = Oswald({ subsets: ["latin"], weight: ["400"], variable: "--n9-cond" });
const serif = Cormorant({ subsets: ["latin"], weight: ["400", "500"], style: ["normal", "italic"], variable: "--n9-serif" });
const sans = Inter_Tight({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--n9-sans" });

export const metadata: Metadata = {
  title: "Ninety South, polar expeditions | Motion Library replica",
  description:
    "A fictional polar expedition operator in the UI and motion of White Desert: a giant place name that rises over the hero, hand-drawn scribbles and a signature that draw themselves, a hover accordion of priced trips, ice slats that wipe across into a pinned run of camp cards, drifting route letters over fog and a pinned flight map where the route draws, a plane follows it and the numbers count.",
};

export default function Page() {
  return (
    <div className={`${cond.variable} ${serif.variable} ${sans.variable}`}>
      <Site />
    </div>
  );
}
