import type { Metadata } from "next";
import { Inter, Newsreader, Cedarville_Cursive } from "next/font/google";
import Site from "@/components/sites/emberroad/Site";
import "./emberroad.css";

// F37 Wicklow Light / Light Italic (serif display) -> Newsreader at weight 300 with its optical-size axis;
// PP Neue Montreal Regular / Medium (UI and body) -> Inter 400 / 500; September Spirit (handwritten kickers) -> Cedarville Cursive.
const serif = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"], variable: "--er-serif-f" });
const sans = Inter({ subsets: ["latin"], weight: ["400", "500"], variable: "--er-sans-f" });
const hand = Cedarville_Cursive({ subsets: ["latin"], weight: "400", variable: "--er-hand-f" });

export const metadata: Metadata = {
  title: "Ember Road | Motion Library replica",
  description:
    "A fictional tailor-made travel company for Morocco, Jordan, Oman, Uzbekistan and Georgia in the layout and motion of Red Dot Tours (reddottours.com): a full-bleed hero with a light serif headline, a white header with mega menus, a fanned-card destination carousel over a sliding panorama, a giant trip-type list where photos peek out of the hovered word, a film still that opens from a 20% inset, a marquee that reverses with the scroll, featured stays and a journal.",
};

export default function Page() {
  return (
    <div className={`${serif.variable} ${sans.variable} ${hand.variable}`}>
      <Site />
    </div>
  );
}
