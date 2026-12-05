import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Site from "@/components/sites/maren/Site";
import "./maren.css";

const sans = Inter({ subsets: ["latin"], weight: ["400"], variable: "--mr-sans" });

export const metadata: Metadata = {
  title: "Maren Hair & Art | Motion Library replica",
  description:
    "Fictional hair salon and gallery rebuilt 1:1 in the UI of Alice Hair Art: tiny tracked caps on light grey, a hero collage of black and white portraits that keeps snapping into new grid positions, typewriter text reveals, fixed difference-blend header and footer bars, stepped black highlight hovers, stylist rows that light up and an exhibition wall of original generative paintings.",
};

export default function Page() {
  const v = { ["--mr-sans" as string]: sans.style.fontFamily };
  return (
    <div className={sans.variable} style={v}>
      <Site />
    </div>
  );
}
