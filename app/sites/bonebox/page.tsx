import type { Metadata } from "next";
import { Inter_Tight, Sometype_Mono } from "next/font/google";
import Site from "@/components/sites/bonebox/Site";
import "./bonebox.css";

const sans = Inter_Tight({ subsets: ["latin"], variable: "--bb-sans" });
const mono = Sometype_Mono({ subsets: ["latin"], variable: "--bb-mono" });

export const metadata: Metadata = {
  title: "Bonebox | Replica 35",
  description:
    "A fictional digital agency in the UI and motion of lamalama.com: a pixel-block loader that tiles the brand mark across the screen, a WebGL backdrop that turns a generated showreel (with a glitching x-ray skeleton) into a block halftone and dissolves section edges in blocks, a cursor that leaves a trail of tiny marks, scrambling mono labels, an expanding pill menu and case rows that fly their tiles open.",
};

export default function Page() {
  return (
    <div className={`${sans.variable} ${mono.variable}`}>
      <Site />
    </div>
  );
}
