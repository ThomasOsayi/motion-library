import type { Metadata } from "next";
import { Newsreader, Instrument_Sans, Nothing_You_Could_Do } from "next/font/google";
import Site from "@/components/sites/lumea/Site";
import "./lumea.css";

const serif = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"], variable: "--lm-serif" });
const sans = Instrument_Sans({ subsets: ["latin"], weight: ["400"], variable: "--lm-sans" });
const hand = Nothing_You_Could_Do({ subsets: ["latin"], weight: ["400"], variable: "--lm-hand" });

export const metadata: Metadata = {
  title: "Lumea Private Island | Motion Library replica",
  description:
    "Fictional private island resort rebuilt 1:1 in the UI and motion of Velaa: a film hero with timed captions, a handwritten note that writes itself, a navy band where two photo columns travel at different speeds past a centred line, a portrait that grows to fill the screen, split serif headings rising word by word, a staggered dining row, event cards and a framed booking call.",
};

export default function Page() {
  return (
    <div className={`${serif.variable} ${sans.variable} ${hand.variable}`}>
      <Site />
    </div>
  );
}
