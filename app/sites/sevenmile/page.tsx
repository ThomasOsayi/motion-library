import type { Metadata } from "next";
import { Instrument_Serif, Inter_Tight } from "next/font/google";
import Site from "@/components/sites/sevenmile/Site";
import "./sevenmile.css";

// PP Editorial New (wordmark, headings) -> Instrument Serif 400; PP Neue Montreal 400 / 500 (UI and body) -> Inter Tight 400 / 500.
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", variable: "--sm-serif" });
const sans = Inter_Tight({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--sm-sans" });

export const metadata: Metadata = {
  title: "Sevenmile | Motion Library replica",
  description:
    "A fictional everyday running and movement label in the layout and motion of Morrow (morrow.valerian.studio): a thin announcement marquee, a centred serif wordmark over a grainy black and white street film, a header that steps aside inside the hero and returns frosted, product cards that flip through their pictures and slide up a size picker, a slide-in bag, category tiles with soft parallax and sweeping underlines, a clip-revealed lookbook collage, journal cards and a closing street photo with coordinates.",
};

export default function Page() {
  return (
    <div className={`${serif.variable} ${sans.variable}`}>
      <Site />
    </div>
  );
}
