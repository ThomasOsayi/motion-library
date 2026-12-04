import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import Site from "@/components/sites/ashgrove/Site";
import "./ashgrove.css";

const serif = Playfair_Display({ subsets: ["latin"], weight: ["400"], variable: "--ag-serif" });
const sans = Inter({ subsets: ["latin"], weight: ["400", "600"], variable: "--ag-sans" });

export const metadata: Metadata = {
  title: "Ashgrove, music, sports, ventures | Motion Library replica",
  description:
    "A fictional management company in the UI and motion of Milk & Honey: a roman-numeral rail that tracks the chapter and the page, giant serif words that rise and tighten, a black and white roster that turns to colour on hover, an artist list with an image that trails the cursor, counters over a turning ring and city tabs that open sideways.",
};

export default function Page() {
  return (
    <div className={`${serif.variable} ${sans.variable}`}>
      <Site />
    </div>
  );
}
