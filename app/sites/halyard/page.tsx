import type { Metadata } from "next";
import { Anton, Six_Caps, Inter, Playfair_Display, Unbounded } from "next/font/google";
import Site from "@/components/sites/halyard/Site";
import "./halyard.css";

// closest free matches: Compacta Light (bands, buttons) -> Six Caps, Compacta Bold (decades, statement) -> Anton,
// Romie (taglines) -> Playfair Display 700, Suisse Intl Medium (body, roster) -> Inter 500/700, outline wordmark -> Unbounded 800
const light = Six_Caps({ subsets: ["latin"], weight: "400", variable: "--hy-light-f", adjustFontFallback: false });
const bold = Anton({ subsets: ["latin"], weight: "400", variable: "--hy-bold-f" });
const serif = Playfair_Display({ subsets: ["latin"], weight: ["700"], variable: "--hy-serif-f" });
const sans = Inter({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--hy-sans-f" });
const wide = Unbounded({ subsets: ["latin"], weight: ["800"], variable: "--hy-wide-f" });

export const metadata: Metadata = {
  title: "Halyard Records | Motion Library replica",
  description:
    "A fictional independent record label in the UI and motion of RCA Records: a black disc that drops onto a white page and grows into the hero film, an outline wordmark, a round Watch Video disc, endless condensed section bands, a draggable merch rail, an artist roster whose centred name turns green and swaps the backdrop, a decade timeline that slides sideways after its starter tab is clicked, scroll-inked copy and a green join band whose letters jump up.",
};

export default function Page() {
  return (
    <div className={`${light.variable} ${bold.variable} ${serif.variable} ${sans.variable} ${wide.variable}`}>
      <Site />
    </div>
  );
}
