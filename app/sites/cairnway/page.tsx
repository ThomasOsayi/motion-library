import type { Metadata } from "next";
import { Montserrat, Nothing_You_Could_Do, Playfair_Display } from "next/font/google";
import Site from "@/components/sites/cairnway/Site";
import "./cairnway.css";

// Bonvivant Serif (high-contrast display serif with ball terminals) -> Playfair Display;
// Montserrat stays Montserrat; the handwriting face is Nothing You Could Do, as on the reference.
const serif = Playfair_Display({ subsets: ["latin"], weight: ["400", "500"], style: ["normal", "italic"], variable: "--cw-serif" });
const sans = Montserrat({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700", "800"], style: ["normal", "italic"], variable: "--cw-sans" });
const hand = Nothing_You_Could_Do({ subsets: ["latin"], weight: "400", variable: "--cw-hand" });

export const metadata: Metadata = {
  title: "Cairnway | Motion Library replica",
  description:
    "A fictional organisation and change consultancy in the layout and motion of TO TOP (to-top.ch): a curtain lifts and a layered mountain landscape rises out of a blur under a dropping serif headline, a yellow disc drifts after the pointer, a signpost swings in with two concern cards, sticky summit cards shrink away under each other, format cards on a yellow cloth, bushes that part around a badge, stacked resource cards and a summit with a flag.",
};

export default function Page() {
  return (
    <div className={`${serif.variable} ${sans.variable} ${hand.variable}`}>
      <Site />
    </div>
  );
}
