import type { Metadata } from "next";
import { Imbue, Mrs_Saint_Delafield, Archivo } from "next/font/google";
import Site from "@/components/sites/velaro/Site";
import "./velaro.css";

const serif = Imbue({ subsets: ["latin"], axes: ["opsz"], variable: "--vl-serif" });
const script = Mrs_Saint_Delafield({ subsets: ["latin"], weight: "400", variable: "--vl-script" });
const sans = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--vl-sans" });

export const metadata: Metadata = {
  title: "Velaro | Replica 08",
  description:
    "A fictional coastal residential development in the UI and motion of era-residence.com: a plum curtain with an arch window that rises and grows to reveal the hero, a semicircle section edge with words set along its curve, a horizontal location track with a drawn route map, arched sections rising over pinned photos, sliders and a shrinking footer frame.",
};

export default function Page() {
  return (
    <div className={`${serif.variable} ${script.variable} ${sans.variable}`}>
      <Site />
    </div>
  );
}
