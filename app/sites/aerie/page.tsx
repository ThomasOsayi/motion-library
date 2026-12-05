import type { Metadata } from "next";
import { Source_Serif_4, Inter } from "next/font/google";
import Site from "@/components/sites/aerie/Site";
import "./aerie.css";

const serif = Source_Serif_4({ subsets: ["latin"], weight: ["400", "500"], variable: "--ae-serif" });
const sans = Inter({ subsets: ["latin"], weight: ["400", "700"], variable: "--ae-sans" });

export const metadata: Metadata = {
  title: "Aerie Heat Pumps | Motion Library replica",
  description:
    "Fictional ductless heat pump brand rebuilt 1:1 in the UI of Quilt: a calm photo hero, a thermostat gallery with thumbnail switcher that opens from an inset, isometric rooms floating into place with temperature chips, a three-column homeowner story wall drifting at different speeds, a coral pattern panel, a colour bento and a black footer form.",
};

export default function Page() {
  const v = { ["--ae-serif" as string]: serif.style.fontFamily, ["--ae-sans" as string]: sans.style.fontFamily };
  return (
    <div className={`${serif.variable} ${sans.variable}`} style={v}>
      <Site />
    </div>
  );
}
