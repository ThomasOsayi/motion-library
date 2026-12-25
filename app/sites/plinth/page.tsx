import type { Metadata } from "next";
import { Inter_Tight, DM_Mono } from "next/font/google";
import Site from "@/components/sites/plinth/Site";
import "./plinth.css";

// The reference sets everything in Neue Haas Grotesk Display 500 with ABC Monument Grotesk Mono labels;
// Inter Tight 600 (closest in colour to the reference's 500) and DM Mono 500 stand in.
const sans = Inter_Tight({ subsets: ["latin"], weight: ["600"], variable: "--pl-sans" });
const mono = DM_Mono({ subsets: ["latin"], weight: ["500"], variable: "--pl-mono" });

export const metadata: Metadata = {
  title: "Plinth Studio | Motion Library replica",
  description:
    "A fictional collectible stone furniture studio in the layout and motion of Monolith (monolith.nyc): a loader whose small wordmark flicks pieces through a slot and flies onto a full-width blocky wordmark, a header with a live studio clock and a scroll percentage, an endless numbered catalogue of rendered pieces in three stones on a loosely hung five-column grid, a crosshair cursor with rolling captions, an ink wipe between pages, an information drawer, piece pages with a finish switcher, a turntable and spec rules that draw in, and a drag rail of more pieces.",
};

export default function Page() {
  return (
    <div className={`${sans.variable} ${mono.variable}`}>
      <Site />
    </div>
  );
}
