import type { Metadata } from "next";
import { Anton, Inter } from "next/font/google";
import Site from "@/components/sites/rally/Site";
import "./rally.css";

const cond = Anton({ subsets: ["latin"], weight: "400", variable: "--rh-cond" });
const sans = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--rh-sans" });

export const metadata: Metadata = {
  title: "Rally House, tennis and padel club | Motion Library replica",
  description:
    "A fictional tennis club in the UI and motion of Break Point: a framed crossfading hero with a condensed headline whose last words are outlined, a paragraph that darkens word by word, a pinned cloud of coach photos that flies past the camera, a pinned sideways reel of programmes, priced plans with a monthly and annual switch, court rates, FAQ, sample member texts, a parallax photo wall and an aerial closing call.",
};

export default function Page() {
  return (
    <div className={`${cond.variable} ${sans.variable}`}>
      <Site />
    </div>
  );
}
