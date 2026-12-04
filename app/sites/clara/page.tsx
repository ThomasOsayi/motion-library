import type { Metadata } from "next";
import { Antonio, Sacramento, Afacad } from "next/font/google";
import Site from "@/components/sites/clara/Site";
import "./clara.css";

const disp = Antonio({ subsets: ["latin"], weight: ["300", "400"], variable: "--cl-disp" });
const scr = Sacramento({ subsets: ["latin"], weight: ["400"], variable: "--cl-scr" });
const sans = Afacad({ subsets: ["latin"], weight: ["400", "500"], variable: "--cl-sans" });

export const metadata: Metadata = {
  title: "Clara, island concierge | Motion Library replica",
  description:
    "A fictional island concierge in the UI and motion of Faith Ibiza: an arch window that grows into a full-screen hero while a script line writes on, drifting polaroids, a collage of services that reveal at different speeds, a sticky polaroid stack that flips as each value scrolls past, a scroll-driven marquee and party-date cards.",
};

export default function Page() {
  return (
    <div className={`${disp.variable} ${scr.variable} ${sans.variable}`}>
      <Site />
    </div>
  );
}
