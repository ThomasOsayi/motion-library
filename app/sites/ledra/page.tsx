import type { Metadata } from "next";
import { Inter, Outfit, Satisfy } from "next/font/google";
import Site from "@/components/sites/ledra/Site";
import "./ledra.css";

// The reference sets display caps in Gadner, editions in the Devina Garden script and UI in Inter;
// Outfit 600 and Satisfy stand in for the first two.
const sans = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--ld-sans" });
const display = Outfit({ subsets: ["latin"], weight: ["600"], variable: "--ld-display" });
const script = Satisfy({ subsets: ["latin"], weight: ["400"], variable: "--ld-script" });

export const metadata: Metadata = {
  title: "Ledra | Motion Library replica",
  description:
    "A fictional two-person leather workshop in the layout and motion of Patike (patike.ch): a split-curtain preloader whose monogram fills from the outline up, a scroll film where one glass thread draws the cursive L across a sky that turns from day through sunset and night to sunrise while the camera rides its tip, and a one-screen shop whose products sit in a single depth row that recolours the whole page per item, with filter chips, a giant product name, a pill menu and a product view.",
};

export default function Page() {
  return (
    <div className={`${sans.variable} ${display.variable} ${script.variable}`}>
      <Site />
    </div>
  );
}
