import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import Site from "@/components/sites/haulwell/Site";
import "./haulwell.css";

const sans = Figtree({ subsets: ["latin"], weight: ["300", "400", "500", "600"], variable: "--hw-sans" });

export const metadata: Metadata = {
  title: "Haulwell Moving | Motion Library replica",
  description:
    "Fictional moving company rebuilt 1:1 in the UI of Bellhop: a sticky header with a booking pill, a quote-first hero with a rounded photo wiping in, line icons that draw themselves across service grids, a video about band, counting stats, a navy review band, lifting mission cards, alternating how-it-works steps with phone mockups and chat bubbles, and region tabs.",
};

export default function Page() {
  const v = { ["--hw-sans" as string]: sans.style.fontFamily };
  return (
    <div className={sans.variable} style={v}>
      <Site />
    </div>
  );
}
