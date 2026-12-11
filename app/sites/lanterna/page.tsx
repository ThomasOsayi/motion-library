import type { Metadata } from "next";
import { Playfair_Display, Jost, Montserrat } from "next/font/google";
import Site from "@/components/sites/lanterna/Site";
import "./lanterna.css";

// Reference faces: Playfair Display (kept, open source), Futura PT -> Jost, Montserrat (kept).
const serif = Playfair_Display({ subsets: ["latin"], weight: ["400", "500"], style: ["normal", "italic"], variable: "--ln-serif-f" });
const sans = Jost({ subsets: ["latin"], weight: ["400", "500"], variable: "--ln-sans-f" });
const label = Montserrat({ subsets: ["latin"], weight: ["600"], variable: "--ln-label-f" });

export const metadata: Metadata = {
  title: "Lanterna | Motion Library replica",
  description:
    "A fictional live show and entertainment producer in the layout and motion of Dragone: a sticky black header with a full-width contact strip menu, an italic serif hero line with red brackets over an ensemble photo, framed show cards whose photos zoom and blush red on hover, an about section over drifting embers with a monogram that leans away from the cursor, a showreel poster that plays a film made from stills, news cards and a contact band ending in a troupe of performer silhouettes on a red horizon.",
};

export default function Page() {
  return (
    <div className={`${serif.variable} ${sans.variable} ${label.variable}`}>
      <Site />
    </div>
  );
}
