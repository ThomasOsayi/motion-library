import type { Metadata } from "next";
import { Cormorant_Garamond, Raleway, Pinyon_Script } from "next/font/google";
import Site from "@/components/sites/ondina/Site";
import "./ondina.css";

const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--od-serif" });
const sans = Raleway({ subsets: ["latin"], weight: ["300", "400", "500", "600"], variable: "--od-sans" });
const script = Pinyon_Script({ subsets: ["latin"], weight: "400", variable: "--od-script" });

export const metadata: Metadata = {
  title: "Villa Ondina, boutique hotel | Motion Library replica",
  description:
    "A fictional coastal villa in the UI and motion of Villa Aurelia: carved doors that swing open onto the sea, a script title that writes itself in, a summer and winter season switch, a room viewer with glass spec cards, a drag carousel of experiences tilted in 3D, a crossfading dining slider, a window-shaped photo reveal, a booking form and a live local clock in the footer.",
};

export default function Page() {
  return (
    <div className={`${serif.variable} ${sans.variable} ${script.variable}`}>
      <Site />
    </div>
  );
}
