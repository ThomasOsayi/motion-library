import type { Metadata } from "next";
import { Source_Serif_4, Geist, Geist_Mono } from "next/font/google";
import Site from "@/components/sites/halberg/Site";
import "./halberg.css";

const serif = Source_Serif_4({ subsets: ["latin"], axes: ["opsz"], variable: "--hl-serif" });
const sans = Geist({ subsets: ["latin"], variable: "--hl-sans" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--hl-mono" });

export const metadata: Metadata = {
  title: "Halberg Lowe | Replica 14",
  description:
    "A fictional business law firm in the UI and motion of kuemmerlein.de: warm greys and a lime-yellow circle motif that arrives in notched card corners, lights up circle by circle in a sticky panel, grows beside a pill button and swells inside a sticky yellow card while principles swap; light serif headlines, a frosted mega menu and drifting team badges.",
};

export default function Page() {
  return (
    <div className={`${serif.variable} ${sans.variable} ${mono.variable}`}>
      <Site />
    </div>
  );
}
