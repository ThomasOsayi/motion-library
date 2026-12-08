import type { Metadata } from "next";
import { Archivo, Newsreader } from "next/font/google";
import Site from "@/components/sites/liaison/Site";
import "./liaison.css";

// closest free matches: ABC Favorit Bold (uppercase labels and headlines) -> Archivo 700 at a slightly wide
// setting, WT Kormelink Roman and Italic (body serif) -> Newsreader
const sans = Archivo({ subsets: ["latin"], weight: "variable", axes: ["wdth"], variable: "--ln-sans" });
const serif = Newsreader({ subsets: ["latin"], weight: ["300", "400"], style: ["normal", "italic"], variable: "--ln-serif" });

export const metadata: Metadata = {
  title: "LIAIS(O)N Milano | Motion Library replica",
  description:
    "A fictional Milan agency that pairs fashion and beauty brands with creative talent, in the UI and motion of CURATR Paris: a paper business card over a black and white photo that grows into a long text column, a vertical wordmark nav that slides in on hover, role words that roll inside italic brackets while photos drift at different depths, two halves of a photo that meet behind the headline, a horizontal showcase with label columns rolling at their own inertia, a client roster over a fixed photo, stacking service headings, and an endless page that loops back to the hero.",
};

export default function Page() {
  return (
    <div className={`${sans.variable} ${serif.variable}`}>
      <Site />
    </div>
  );
}
