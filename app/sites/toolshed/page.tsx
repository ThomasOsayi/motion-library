import type { Metadata } from "next";
import { Geist, Geist_Mono, La_Belle_Aurore, Archivo } from "next/font/google";
import Site from "@/components/sites/toolshed/Site";
import "./toolshed.css";

const sans = Geist({ subsets: ["latin"], variable: "--ts-sans" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--ts-mono" });
const script = La_Belle_Aurore({ subsets: ["latin"], weight: "400", variable: "--ts-script" });
const wide = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--ts-wide" });

export const metadata: Metadata = {
  title: "Toolshed | Replica 34",
  description:
    "A fictional membership of web dev resources in the UI and motion of osmo.supply: a small dark pill nav that unfolds into a mega menu, a hero wheel of animated resource cards turning over the fold, a reel block that widens open, a founder portrait cut into rotating rings, drum sliders, an arc slider of membership cards with a drag cursor, a dotted globe, flick cards and a footer wordmark that swings into place.",
};

export default function Page() {
  return (
    <div className={`${sans.variable} ${mono.variable} ${script.variable} ${wide.variable}`}>
      <Site />
    </div>
  );
}
