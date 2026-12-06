import type { Metadata } from "next";
import { Righteous, Montserrat } from "next/font/google";
import Site from "@/components/sites/wildstem/Site";
import "./wildstem.css";

const display = Righteous({ subsets: ["latin"], weight: ["400"], variable: "--ws-display" });
const sans = Montserrat({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--ws-sans" });

export const metadata: Metadata = {
  title: "Wildstem | Motion Library replica",
  description:
    "A fictional Bristol artisan florist in the UI and motion of Oh! Les Fleurs: a big rounded teal headline with drawn shapes whose lines slide against each other on scroll, tilted photo frames that drift down into a fanned stack, product rows whose cards tilt on hover, four colour value cards that parade across a sticky title and swing between tilts, an arched business panel, a flower row that sinks as you pass and a footer where giant letters rain in and pile up with real physics.",
};

export default function Page() {
  return (
    <div className={`${display.variable} ${sans.variable}`}>
      <Site />
    </div>
  );
}
