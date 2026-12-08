import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import Site from "@/components/sites/marsh/Site";
import "./marsh.css";

// closest free matches: Freight Display Pro Black (titles) -> Fraunces at 900 with the display optical size,
// Neue Haas Grotesk Text (body) -> Inter
const serif = Fraunces({ subsets: ["latin"], weight: "variable", axes: ["opsz", "SOFT"], variable: "--mp-serif-f" });
const sans = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700", "900"], style: ["normal"], variable: "--mp-sans-f" });

export const metadata: Metadata = {
  title: "Ilse Marsh Pilates | Motion Library replica",
  description:
    "A fictional private Pilates studio in the UI and motion of Trevor Blount Pilates: a heavy serif wordmark with a red tittle that sits beside the hero photo and shrinks into the corner on scroll, photos that slide in while a cream wedge opens off them, titles rising out of masks with a red full stop that pops in late, self-drawing outline circles, a dashed round menu button with a swinging sheet menu, a red ring cursor that docks on links, gliding price and opening-time tabs with a dotted offer pill, studio notes cards and a sticky call bar on phones.",
};

export default function Page() {
  return (
    <div className={`${serif.variable} ${sans.variable}`}>
      <Site />
    </div>
  );
}
