import type { Metadata } from "next";
import { Newsreader, Inter } from "next/font/google";
import Site from "@/components/sites/evermore/Site";
import "./evermore.css";

const serif = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"], variable: "--ev-serif" });
const sans = Inter({ subsets: ["latin"], weight: ["400", "500"], variable: "--ev-sans" });

export const metadata: Metadata = {
  title: "Evermore Health | Replica 33",
  description:
    "A fictional lab-testing membership in the UI and motion of Function Health: a warm cream page of light serif with orange italic accents, a full-bleed portrait hero with stat columns, step cards with live mini dashboards, condition marquees round a range chart, a grid of test panels, auto-advancing tabs, a sticky how-it-works photo and a soft FAQ.",
};

export default function Page() {
  return (
    <div className={`${serif.variable} ${sans.variable}`}>
      <Site />
    </div>
  );
}
