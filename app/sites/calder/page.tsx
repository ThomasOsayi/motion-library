import type { Metadata } from "next";
import { Instrument_Serif, Inter_Tight } from "next/font/google";
import Site from "@/components/sites/calder/Site";
import "./calder.css";

const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--cd-serif" });
const sans = Inter_Tight({ subsets: ["latin"], variable: "--cd-sans" });

export const metadata: Metadata = {
  title: "Calder Dental Atelier | Replica 09",
  description:
    "A fictional premium esthetic dental studio in the UI and motion of aventuradentalarts.com: a split hero whose photo panel widens to full bleed while the headline changes colour across its edge, a word fill statement, a sticky services film with rising photos, a numbered technology list slider, falling stat bubbles and an arched footer.",
};

export default function Page() {
  return (
    <div className={`${serif.variable} ${sans.variable}`}>
      <Site />
    </div>
  );
}
