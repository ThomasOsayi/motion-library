import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import Site from "@/components/sites/loudlykind/Site";
import "./loudlykind.css";

// GT Walsheim (regular and black) -> Figtree 400 / 800 / 900, the closest free geometric grotesk with a true black weight.
const sans = Figtree({ subsets: ["latin"], weight: ["400", "800", "900"], variable: "--lk-sans" });

export const metadata: Metadata = {
  title: "Loudly Kind | Motion Library replica",
  description:
    "A fictional social-impact creative studio in the layout and motion of Fine Acts (fineacts.co): a wordmark intro that swaps a letter, a hero whose colour panels grow up from the bottom while the last line swaps phrase, giant grotesk section words that rise letter by letter, a project list whose pictures rise in tilted, a pinned services list, a stats counter that rolls its digits, journal tabs, a spin-the-wheels project picker, a stamp smiley newsletter and a footer wordmark whose letters fall apart.",
};

export default function Page() {
  return (
    <div className={sans.variable}>
      <Site />
    </div>
  );
}
