import type { Metadata } from "next";
import { Arimo, Tinos, Cousine } from "next/font/google";
import Site from "@/components/sites/offramp/Site";
import "./offramp.css";

// The reference uses system Helvetica Neue, Times New Roman and Courier; Arimo, Tinos and Cousine are their
// metric-compatible stand-ins so the page measures the same on every machine.
const sans = Arimo({ subsets: ["latin"], weight: ["400", "500"], variable: "--or-sans" });
const serif = Tinos({ subsets: ["latin"], weight: ["400"], style: ["normal", "italic"], variable: "--or-serif" });
const mono = Cousine({ subsets: ["latin"], weight: ["400"], variable: "--or-mono" });

export const metadata: Metadata = {
  title: "The Off Ramp | Motion Library replica",
  description:
    "A fictional multi-use venue (kitchen, hotel, rooms, school and workshop) in the layout and motion of De Groene Afslag (degroeneafslag.nl): a mirrored wordmark whose section titles dock beside it as each colour panel arrives, boxed headlines with italic serif accents, cut-out collages that swing when the cursor knocks them, buttons that rain rockets, carrots or pencils up the screen, an agenda, a news slider and a spine menu.",
};

export default function Page() {
  return (
    <div className={`${sans.variable} ${serif.variable} ${mono.variable}`}>
      <Site />
    </div>
  );
}
