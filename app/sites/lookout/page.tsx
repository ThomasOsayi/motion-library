import type { Metadata } from "next";
import { IBM_Plex_Mono, Yellowtail } from "next/font/google";
import Site from "@/components/sites/lookout/Site";
import "./lookout.css";

const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["500"], variable: "--lk-mono" });
const scr = Yellowtail({ subsets: ["latin"], weight: ["400"], variable: "--lk-scr" });

export const metadata: Metadata = {
  title: "Lookout, astronomy nights | Motion Library replica",
  description:
    "A fictional astronomy meet-up in the UI of Star Party: a one-screen live star chart of the sky over Los Angeles worked out from real star coordinates and sidereal time, with constellation lines, the sun, a ticking local clock, drag to turn the sky, a day and night switch, a speed-up-time button and draggable retro windows.",
};

export default function Page() {
  return (
    <div className={`${mono.variable} ${scr.variable}`}>
      <Site />
    </div>
  );
}
