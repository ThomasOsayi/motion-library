import type { Metadata } from "next";
import { Mozilla_Headline, Roboto_Condensed } from "next/font/google";
import Site from "@/components/sites/talus/Site";
import "./talus.css";

// Mozilla Headline (variable width + weight) is on Google Fonts, as on the reference; body copy is Roboto Condensed.
const head = Mozilla_Headline({ subsets: ["latin"], weight: "variable", axes: ["wdth"], variable: "--tl-head" });
const body = Roboto_Condensed({ subsets: ["latin"], weight: ["200", "300", "400"], variable: "--tl-body" });

export const metadata: Metadata = {
  title: "Talus Mountain Guides | Motion Library replica",
  description:
    "A fictional mountain guiding company in the layout and motion of Alpine Guides (alpineguides.co.nz): a gold and dark page wipe, a pinned hero whose second and third films open out of a centre slit, masked word headings, counting stats, curtain-split image reveals, a draggable trip slider, an invented range map with hover regions and dropping pins, a pinned guide column that scales by distance from centre, a dark to light theme flip, sample reviews, a partner marquee and a slide-up contact sheet.",
};

export default function Page() {
  return (
    <div className={`${head.variable} ${body.variable}`}>
      <Site />
    </div>
  );
}
