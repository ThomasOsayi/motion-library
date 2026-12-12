import type { Metadata } from "next";
import { EB_Garamond, Cabin } from "next/font/google";
import Site from "@/components/sites/kelo/Site";
import "./kelo.css";

// Headings: Garamond Premier Pro on the reference -> EB Garamond.
// Body and UI: Gill Sans Nova on the reference -> Cabin (a humanist sans drawn after Johnston and Gill).
const serif = EB_Garamond({ subsets: ["latin"], weight: ["400", "600", "700"], variable: "--k-serif" });
const sans = Cabin({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--k-sans" });

export const metadata: Metadata = {
  title: "Kelowood Saunas | Motion Library replica",
  description:
    "A fictional maker of handcrafted saunas and cabins in the layout and motion of Iglucraft: a full-bleed hero that gains page gutters as you scroll, a transparent header that hands over to a compact bar, hover popups with an underline wipe, overscanned split-section parallax, a looping client-notes carousel, image link panels that rise into place and draw their border on hover, and a right-hand navigation sheet.",
};

export default function Page() {
  return (
    <div className={`${serif.variable} ${sans.variable}`}>
      <Site />
    </div>
  );
}
