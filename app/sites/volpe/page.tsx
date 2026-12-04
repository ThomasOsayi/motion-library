import type { Metadata } from "next";
import { Inter_Tight, Bodoni_Moda } from "next/font/google";
import Site from "@/components/sites/volpe/Site";
import "./volpe.css";

const sans = Inter_Tight({ subsets: ["latin"], variable: "--vo-sans" });
const serif = Bodoni_Moda({ subsets: ["latin"], axes: ["opsz"], style: ["normal", "italic"], variable: "--vo-serif" });

export const metadata: Metadata = {
  title: "Casa Volpe | Replica 19",
  description:
    "A fictional family winery in the UI and motion of bertani.net: a year countdown preloader with a red wipe, a horizontal page driven by the wheel or drag, a sidebar that takes the colour of each section, framed text boxes that travel vertically, a wine list with unmasked badges, a vintage timeline and a magnetic blend cursor.",
};

export default function Page() {
  return (
    <div className={`${sans.variable} ${serif.variable}`}>
      <Site />
    </div>
  );
}
