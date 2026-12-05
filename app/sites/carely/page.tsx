import type { Metadata } from "next";
import { Manrope, Roboto } from "next/font/google";
import Site from "@/components/sites/carely/Site";
import "./carely.css";

const sans = Manrope({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--cr-sans" });
const body = Roboto({ subsets: ["latin"], weight: ["400"], variable: "--cr-body" });

export const metadata: Metadata = {
  title: "Carely Rides | Motion Library replica",
  description:
    "Fictional medical rideshare platform rebuilt 1:1 in the UI of Wingz: a dark mint and violet platform site with a care photo hero, a tile map of the service area that lights up in a random sweep on scroll, a pale card of lifting feature tiles, a pinned ecosystem section where tabs advance with scroll beside rotating violet orbit rings and nodes, partner and driver cards and a pale footer card.",
};

export default function Page() {
  const v = { ["--cr-sans" as string]: sans.style.fontFamily, ["--cr-body" as string]: body.style.fontFamily };
  return (
    <div className={`${sans.variable} ${body.variable}`} style={v}>
      <Site />
    </div>
  );
}
