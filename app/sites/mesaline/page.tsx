import type { Metadata } from "next";
import { Barlow_Condensed, Fraunces, Inter_Tight } from "next/font/google";
import Site from "@/components/sites/mesaline/Site";
import "./mesaline.css";

// Obviously Narrow 470 (titles, buttons) -> Barlow Condensed 600; Larken 500 (leads) -> Fraunces 500 with a soft
// optical size; Neue Haas Grotesk Text (body) -> Inter Tight 400 / 500.
const cond = Barlow_Condensed({ subsets: ["latin"], weight: ["600", "700"], variable: "--ml-cond-f" });
const serif = Fraunces({ subsets: ["latin"], weight: "variable", axes: ["SOFT", "opsz"], variable: "--ml-serif-f" });
const sans = Inter_Tight({ subsets: ["latin"], weight: ["400", "500"], variable: "--ml-sans-f" });

export const metadata: Metadata = {
  title: "Mesaline Television | Motion Library replica",
  description:
    "A fictional TV production company from the high desert in the layout and motion of Monument (monument.tv): red and orange slanted panels that split open over the reel, pinned scenes that fold in with crooked polygon wipes and snap when the wheel stops, a parallax canyon built from cut-out layers, a crew roster whose portraits wipe into a slot, a draggable press rail and stacked Contact, Pitch and Casting bands.",
};

export default function Page() {
  return (
    <div className={`${cond.variable} ${serif.variable} ${sans.variable}`}>
      <Site />
    </div>
  );
}
