import type { Metadata } from "next";
import { Inter, Inter_Tight, IBM_Plex_Mono, Caveat } from "next/font/google";
import Site from "@/components/sites/rightbench/Site";
import "./rightbench.css";

// Neue Montreal (display grotesk) -> Inter Tight 500; Inter 300 body; IBM Plex Mono labels; Caveat for the script line.
const display = Inter_Tight({ subsets: ["latin"], weight: ["400", "500"], variable: "--rb-fd" });
const body = Inter({ subsets: ["latin"], weight: ["300", "400", "500"], variable: "--rb-fb" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--rb-fm" });
const script = Caveat({ subsets: ["latin"], weight: ["400"], variable: "--rb-fs" });

export const metadata: Metadata = {
  title: "Rightbench | Motion Library replica",
  description:
    "A fictional remote staffing service in the layout and motion of Assistantly (assistantly.com): a hero whose underline draws itself under role chips, a stage with an owl mascot that jumps and throws confetti, sample candidate notes that pop in and a scored profile card, live UI bento tiles (working-style axes, city clocks, a seniority ladder, a 90-day track), fanned sample review cards, a pricing equation and an owl that peeks over the footer.",
};

export default function Page() {
  return (
    <div className={`${display.variable} ${body.variable} ${mono.variable} ${script.variable}`}>
      <Site />
    </div>
  );
}
