import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import Site from "@/components/sites/liora/Site";
import "./liora.css";

const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["400"], style: ["normal", "italic"], variable: "--lv-serif" });
const sans = Inter({ subsets: ["latin"], weight: ["300", "400"], variable: "--lv-sans" });

export const metadata: Metadata = {
  title: "Liora Vale Jewelry | Motion Library replica",
  description:
    "Fictional jewelry house rebuilt 1:1 in the UI of Nida Tabba: a crossfading collection slider with a gold serif wordmark and a fine gold line that draws itself, a thumbnail strip of the next collections, editorial photo collages drifting at different speeds, a hand-drawn loop around a big serif line, an illustrative map with hoverable collection names, a dark subscribe card, collection and catalog grids and a paragraph that brightens word by word.",
};

export default function Page() {
  const v = { ["--lv-serif" as string]: serif.style.fontFamily, ["--lv-sans" as string]: sans.style.fontFamily };
  return (
    <div className={`${serif.variable} ${sans.variable}`} style={v}>
      <Site />
    </div>
  );
}
