import type { Metadata } from "next";
import { Fraunces, Quicksand } from "next/font/google";
import Site from "@/components/sites/brightside/Site";
import "./brightside.css";

const display = Fraunces({ subsets: ["latin"], axes: ["SOFT", "WONK", "opsz"], variable: "--bs-display" });
const sans = Quicksand({ subsets: ["latin"], variable: "--bs-sans" });

export const metadata: Metadata = {
  title: "Brightside Fest | Replica 17",
  description:
    "A fictional one-day design and community festival in the UI and motion of flowfest.co.uk: a sun mascot that types a greeting, retro rainbow stripes that draw in and out with scroll, die-cut sticker headlines, a draggable photo stack, a striped perspective floor, speaker cards with cut-out portraits and follow-the-cursor name tags, sticky stacked sample posts, a folder accordion and a rising sun footer.",
};

export default function Page() {
  return (
    <div className={`${display.variable} ${sans.variable}`}>
      <Site />
    </div>
  );
}
