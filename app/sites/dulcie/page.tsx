import type { Metadata } from "next";
import { Bricolage_Grotesque, Figtree, Archivo } from "next/font/google";
import Site from "@/components/sites/dulcie/Site";
import "./dulcie.css";

// closest free matches: Apfel Grotezk (titles) -> Bricolage Grotesque, balto (text) -> Figtree,
// the extended black footer wordmark -> Archivo at width 125
const title = Bricolage_Grotesque({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], variable: "--dc-title" });
const text = Figtree({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--dc-text" });
const wide = Archivo({ subsets: ["latin"], weight: "variable", axes: ["wdth"], variable: "--dc-wide" });

export const metadata: Metadata = {
  title: "Dulcie | Motion Library replica",
  description:
    "A fictional independent bakery in the UI and motion of Bernice Bakery: a dark photo hero whose words rise and tilt in, a pink sticker that gets bitten and drops crumbs, arch-topped product cards over a tilted marquee of huge outlined type, a row of arch windows that open in a stagger, a cookies and cakes browser whose products tip away and back in, press notes on a sliding band, a cake photo wrapped in an arc of type, pill buttons that fill from the pointer, and a footer revealed under the page.",
};

export default function Page() {
  return (
    <div className={`${title.variable} ${text.variable} ${wide.variable}`}>
      <Site />
    </div>
  );
}
