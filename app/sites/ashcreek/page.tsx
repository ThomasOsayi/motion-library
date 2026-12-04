import type { Metadata } from "next";
import { Archivo, Cinzel, Source_Serif_4 } from "next/font/google";
import Site from "@/components/sites/ashcreek/Site";
import "./ashcreek.css";

const wide = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--ak-wide" });
const mark = Cinzel({ subsets: ["latin"], weight: ["700", "900"], variable: "--ak-mark" });
const serif = Source_Serif_4({ subsets: ["latin"], weight: ["400"], variable: "--ak-serif" });

export const metadata: Metadata = {
  title: "Ash Creek Wagyu | Motion Library replica",
  description:
    "Fictional fifth-generation wagyu producer rebuilt 1:1 in the UI and motion of King River: a sticky landscape hero covered by a maroon panel, three product ranges with turning 3D gift boxes over brush-stroke panels, a pinned photo that grows from a column to full screen, square media splits on gum and dust tones, dated insight rows and a giant wordmark footer.",
};

export default function Page() {
  const v = { ["--ak-wide" as string]: wide.style.fontFamily, ["--ak-mark" as string]: mark.style.fontFamily, ["--ak-serif" as string]: serif.style.fontFamily };
  return (
    <div className={`${wide.variable} ${mark.variable} ${serif.variable}`} style={v}>
      <Site />
    </div>
  );
}
