import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import Site from "@/components/sites/amani/Site";
import "./amani.css";

const serif = Fraunces({ subsets: ["latin"], axes: ["SOFT", "opsz"], variable: "--am-serif" });
const sans = Inter({ subsets: ["latin"], weight: ["400", "500"], variable: "--am-sans" });

export const metadata: Metadata = {
  title: "Amani River Collection, safari lodges | Motion Library replica",
  description:
    "Fictional safari collection rebuilt 1:1 in the UI and motion of Tengile MalaMala: a film hero with a light serif headline, a slide-out menu, a strict twelve-column editorial grid, images that open from a tighter crop as they enter, lodge and camp cards, a click-through gallery with a counter, a drifting cloud of small photos around a centred line, a sideways run of portraits and a full-bleed planning call over a green footer.",
};

export default function Page() {
  return (
    <div className={`${serif.variable} ${sans.variable}`}>
      <Site />
    </div>
  );
}
