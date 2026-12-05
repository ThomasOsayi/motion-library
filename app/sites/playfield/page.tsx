import type { Metadata } from "next";
import { Poppins, Bowlby_One } from "next/font/google";
import Site from "@/components/sites/playfield/Site";
import "./playfield.css";

const sans = Poppins({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--pf-sans" });
const disp = Bowlby_One({ subsets: ["latin"], weight: ["400"], variable: "--pf-disp" });

export const metadata: Metadata = {
  title: "Playfield Kids Foundation | Motion Library replica",
  description:
    "Fictional youth sport charity rebuilt 1:1 in the UI of the Montreal Canadiens Children's Foundation: chunky uppercase display type bouncing up over a photo hero, a pinned blue statement where a small photo grows to fill the screen, red, sky and blue story panels that spring in beside zooming photos, a bobbing doodle mascot, tilted stat cards popping onto a pink section, a how-to-help slider, a campaign card, news grid, partner marquee and a footer of stacked cards over a photo.",
};

export default function Page() {
  const v = { ["--pf-sans" as string]: sans.style.fontFamily, ["--pf-disp" as string]: disp.style.fontFamily };
  return (
    <div className={`${sans.variable} ${disp.variable}`} style={v}>
      <Site />
    </div>
  );
}
