import type { Metadata } from "next";
import { Big_Shoulders, Space_Mono, JetBrains_Mono, IBM_Plex_Sans } from "next/font/google";
import Site from "@/components/sites/saddlecut/Site";
import "./saddlecut.css";

// The reference sets headlines in HWT Artz (a heavy condensed wood type, Adobe Fonts), copy in Ellograph CF (a quirky
// monospace, Adobe Fonts) and labels in Config Mono (Adobe Fonts). Big Shoulders 800 (the merged Big Shoulders Display family) stands in for HWT Artz,
// Space Mono for Ellograph CF and JetBrains Mono for Config Mono. The tag engraving uses IBM Plex Sans SemiBold, the
// reference's own engraving face, from Google Fonts.
const display = Big_Shoulders({ subsets: ["latin"], weight: ["800"], variable: "--sc-display", adjustFontFallback: false });
const body = Space_Mono({ subsets: ["latin"], weight: ["400", "700"], variable: "--sc-body" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "600"], variable: "--sc-mono" });
const plex = IBM_Plex_Sans({ subsets: ["latin"], weight: ["600"], variable: "--sc-plex" });

export const metadata: Metadata = {
  title: "Saddlecut | Motion Library replica",
  description:
    "A fictional one-person leather workshop on the invented Gannet Island, in the layout and motion of Kraken Industries (krakenindustries.co): a charcoal page over topographic contours, an acid yellow sidebar with sewing order buttons, a step-by-step wallet configurator with an exterior and interior swatch picker, a luggage tag designer with a live engraving preview, an order review with a sample request form, a ten-year guarantee band and a commissions grid.",
};

export default function Page() {
  return (
    <div className={`${display.variable} ${body.variable} ${mono.variable} ${plex.variable}`}>
      <Site engraveFamily={plex.style.fontFamily} />
    </div>
  );
}
