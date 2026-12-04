import type { Metadata } from "next";
import { Saira, JetBrains_Mono } from "next/font/google";
import Site from "@/components/sites/kinetica/Site";
import "./kinetica.css";

const sans = Saira({ subsets: ["latin"], axes: ["wdth"], variable: "--k-sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--k-mono" });

export const metadata: Metadata = {
  title: "Kinetica | Replica 32",
  description:
    "A fictional open-source JavaScript animation library in the UI and motion of animejs.com: a generated three.js lens whose face carries a coloured progress ring and live demos, an editor window that zooms out around it and turns it into a hidden-line drawing with leader labels, eight feature chapters lighting the ring one segment at a time, an exploded modular view with a shrinking bundle chart, and a scrubbable progress ruler.",
};

export default function Page() {
  return (
    <div className={`${sans.variable} ${mono.variable}`}>
      <Site />
    </div>
  );
}
