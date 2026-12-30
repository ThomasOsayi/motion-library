import type { Metadata } from "next";
import { Saira, Arimo, Azeret_Mono } from "next/font/google";
import Site from "@/components/sites/benchcut/Site";
import "./benchcut.css";

// The reference sets headings in Geom Graphic SemiBold (a wide, squared geometric; commercial), copy in Arial Nova
// and labels in Azeret Mono. Saira at its widest (wdth 125) stands in for Geom Graphic, Arimo for Arial Nova, and
// Azeret Mono is the reference's own face from Google Fonts.
const display = Saira({ subsets: ["latin"], weight: "variable", axes: ["wdth"], variable: "--bc-display" });
const sans = Arimo({ subsets: ["latin"], weight: ["400", "700"], variable: "--bc-sans" });
const mono = Azeret_Mono({ subsets: ["latin"], weight: ["400"], variable: "--bc-mono" });

export const metadata: Metadata = {
  title: "Benchcut | Motion Library replica",
  description:
    "A fictional civil earthworks, utilities and site works contractor in the invented Corran Valley, in the layout and motion of METRIC. (metriccivil.ca): an outline wordmark loader whose photo grows to full screen, a hero photo that wipes away to its own line drawing, hover drop cards over a photo, a pinned service stage where photos hand over between thumbs, counters, a project slider over a blurred photo, a review marquee, a careers card deck and a blue footer with a giant wordmark.",
};

export default function Page() {
  return (
    <div className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <Site />
    </div>
  );
}
