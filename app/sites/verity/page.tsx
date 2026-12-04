import type { Metadata } from "next";
import { Inter_Tight, Crimson_Pro } from "next/font/google";
import Site from "@/components/sites/verity/Site";
import "./verity.css";

const sans = Inter_Tight({ subsets: ["latin"], weight: ["300", "400", "600", "700", "800"], variable: "--vr-sans" });
const serif = Crimson_Pro({ subsets: ["latin"], weight: ["400", "700"], style: ["normal", "italic"], variable: "--vr-serif" });

export const metadata: Metadata = {
  title: "Verity Dentistry, biologic dental studio | Motion Library replica",
  description:
    "Fictional biologic dental practice rebuilt 1:1 in the UI and motion of Rejuvenation Dentistry: a two-row header, a black-and-white hero where three portrait columns rise one after another, a year-chip history, floating expert portraits, a pinned founder section, a news slider, a pinned press wall, a vertical review slider, sticky services with stacked images, a mission tile grid and a dark footer.",
};

export default function Page() {
  return (
    <div className={`${sans.variable} ${serif.variable}`}>
      <Site />
    </div>
  );
}
