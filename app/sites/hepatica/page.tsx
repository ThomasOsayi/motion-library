import type { Metadata } from "next";
import { Comfortaa, Figtree } from "next/font/google";
import Site from "@/components/sites/hepatica/Site";
import "./hepatica.css";

// como (wide rounded geometric display) -> Comfortaa 700; sofia-pro (geometric body sans) -> Figtree.
const heavy = Comfortaa({ subsets: ["latin"], weight: ["600", "700"], variable: "--hp-heavy" });
const regular = Figtree({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--hp-regular" });

export const metadata: Metadata = {
  title: "Hepatica Foundation | Motion Library replica",
  description:
    "A fictional national liver-health charity in the layout and motion of Liver Canada (liver.ca): a lime line that draws itself around the logo, hero photo frames cut from the logo's leaf and bud shapes that crossfade on their own clocks, twinkling pale tile patterns, three path cards, a sample-figure band, a sample story, a newsletter panel and a mega footer with working high-contrast and font-size toggles.",
};

export default function Page() {
  return (
    <div className={`${heavy.variable} ${regular.variable}`}>
      <Site />
    </div>
  );
}
