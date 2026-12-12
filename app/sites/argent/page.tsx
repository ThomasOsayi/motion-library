import type { Metadata } from "next";
import { Archivo, Bebas_Neue, Lora } from "next/font/google";
import Site from "@/components/sites/argent/Site";
import "./argent.css";

// Headline: Plaak 3 on the reference -> Bebas Neue (tall condensed caps, same width per em).
// UI and body: Exposure on the reference -> Lora (warm contemporary text serif).
// Small CTAs and prices: Plaak 6 on the reference -> Archivo at 125% width (extended grotesk).
const cond = Bebas_Neue({ subsets: ["latin"], weight: "400", variable: "--ag-cond-f" });
const serif = Lora({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--ag-serif-f" });
const ext = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--ag-ext-f" });

export const metadata: Metadata = {
  title: "Holloway | Motion Library replica",
  description:
    "A fictional men's silver and gold jewellery shop in the layout and motion of Coutumes: a split two-photo hero with a giant condensed headline trimmed to the bottom edge, a header that turns from transparent to white, hover subnavs with an image sidebar, a drag rail of product cards with hover arrows and a quick panel, collection tiles with bracketed counts and a grain-yellow newsletter footer.",
};

export default function Page() {
  return (
    <div className={`${cond.variable} ${serif.variable} ${ext.variable}`}>
      <Site />
    </div>
  );
}
