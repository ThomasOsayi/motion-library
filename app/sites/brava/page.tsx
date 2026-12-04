import type { Metadata } from "next";
import { Merriweather, Oswald } from "next/font/google";
import Site from "@/components/sites/brava/Site";
import "./brava.css";

const oswald = Oswald({ subsets: ["latin"], weight: ["400", "700"], variable: "--bv-oswald" });
const merri = Merriweather({ subsets: ["latin"], weight: ["300"], variable: "--bv-merri" });

export const metadata: Metadata = {
  title: "Brava Pizza | Replica 13",
  description:
    "A fictional neighbourhood pizzeria in the UI and motion of triplettapizza.com: a stacked neighbourhood loader, a giant wordmark with a boiling hand-inked sun-chef mascot, a badge that flips between sections, ordering tabs, scrolling location marquees, a polaroid wall and an endless page that changes colours every lap.",
};

export default function Page() {
  return (
    <div className={`${oswald.variable} ${merri.variable}`}>
      <Site />
    </div>
  );
}
