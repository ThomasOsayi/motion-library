import type { Metadata } from "next";
import { Big_Shoulders, Archivo, Source_Serif_4, Yellowtail } from "next/font/google";
import Site from "@/components/sites/solano/Site";
import "./solano.css";

const cond = Big_Shoulders({ subsets: ["latin"], weight: ["800"], variable: "--sl-cond", adjustFontFallback: false });
const wide = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--sl-wide" });
const serif = Source_Serif_4({ subsets: ["latin"], weight: ["400"], variable: "--sl-serif" });
const script = Yellowtail({ subsets: ["latin"], weight: ["400"], variable: "--sl-script" });

export const metadata: Metadata = {
  title: "Solano, barrio hotel | Motion Library replica",
  description:
    "Fictional Mediterranean neighbourhood hotel rebuilt 1:1 in the UI and motion of Terreno: the whole page changes colour from lime to red to wine as sections pass, a script wordmark header with a spinning Book Now badge, a framed hero with a booking bar, floating photos around the intro, a room grid, a rotating ring of text around a shuffling photo stack, a pinned run where photos wipe up as the copy changes, a drifting barrio collage and a giant script footer.",
};

export default function Page() {
  return (
    <div className={`${cond.variable} ${wide.variable} ${serif.variable} ${script.variable}`}>
      <Site />
    </div>
  );
}
