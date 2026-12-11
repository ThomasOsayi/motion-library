import type { Metadata } from "next";
import "@fontsource/uncut-sans/400.css";
import "@fontsource/uncut-sans/500.css";
import "@fontsource/uncut-sans/700.css";
import { Jost } from "next/font/google";
import Site from "@/components/sites/quire/Site";
import "./quire.css";

// Headings and UI: Futura PT Demi on the reference -> Jost (open source Futura revival).
// Small text: Graphik on the reference -> Uncut Sans (open source grotesk, same calm build).
const jost = Jost({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--q-head" });

export const metadata: Metadata = {
  title: "Quire Editions | Motion Library replica",
  description:
    "A fictional art book publisher and shop in the layout and motion of Mendo: a slide whose heading is pinned to the screen with an exclusion blend, speed-factor parallax on the hero pictures and a collage of editorial tiles, a drag gallery whose pictures slide in slower than their frame, wedge-wipe image entrances, an auto-scrolling product strip, and menu and cart drawers.",
};

export default function Page() {
  return (
    <div className={jost.variable}>
      <Site />
    </div>
  );
}
