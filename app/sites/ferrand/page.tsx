import type { Metadata } from "next";
import { Playfair_Display, Figtree } from "next/font/google";
import Site from "@/components/sites/ferrand/Site";
import "./ferrand.css";

// the reference sets Playfair Display (free, used as is) with Author for text; Author -> Figtree
const serif = Playfair_Display({ subsets: ["latin"], weight: ["400", "500", "600", "700"], style: ["normal", "italic"], variable: "--fh-serif" });
const sans = Figtree({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--fh-sans" });

export const metadata: Metadata = {
  title: "Ferrand Hale | Motion Library replica",
  description:
    "A fictional London business disputes and restructuring boutique in the UI and motion of cahnwilson.com: a brand entrance where a hairline splits the screen along a slant, portraits uncovered by a sheared page-coloured panel, a sticky commitment section whose tabs, text and sheared tower photo change with scroll, dark photo bands, an expertise accordion, a case list with sliding arrows, a sectors marquee, a timeline that draws on phones and a footer waiting under the page.",
};

export default function Page() {
  return (
    <div className={`${serif.variable} ${sans.variable}`}>
      <Site />
    </div>
  );
}
