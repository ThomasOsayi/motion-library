import type { Metadata } from "next";
import { Archivo, Newsreader, Inter_Tight } from "next/font/google";
import Site from "@/components/sites/lull/Site";
import "./lull.css";

// Söhne Breit Extrafett (wide black grotesk) -> Archivo at wdth 125, weight 800/900;
// Tiempos Headline Light + Tiempos Text Italic -> Newsreader 300 / italic; Söhne Buch / Kräftig -> Inter Tight 400 / 500.
const wide = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--ll-wide" });
const serif = Newsreader({ subsets: ["latin"], weight: ["300", "400"], style: ["normal", "italic"], variable: "--ll-serif" });
const sans = Inter_Tight({ subsets: ["latin"], weight: ["400", "500"], variable: "--ll-sans" });

export const metadata: Metadata = {
  title: "LULL. | Motion Library replica",
  description:
    "A fictional caffeine-free calm-focus drink in the layout and motion of STILL. (drinkstill.nz): a loader whose wordmark fills with the load and flies into the hero, a porthole that follows the cursor through a giant wordmark to a three.js can, pinned flavour and botanical-actives showcases that snap between steps, a pinned five-chapter story, sample press rails that skew with scroll speed, stockist rows that fill on hover and a sample shop.",
};

export default function Page() {
  return (
    <div className={`${wide.variable} ${serif.variable} ${sans.variable}`}>
      <Site fonts={{ wide: wide.style.fontFamily, serif: serif.style.fontFamily, sans: sans.style.fontFamily }} />
    </div>
  );
}
