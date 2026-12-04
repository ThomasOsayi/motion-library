import type { Metadata } from "next";
import { Bebas_Neue, Hanken_Grotesk } from "next/font/google";
import Site from "@/components/sites/avelar/Site";
import "./avelar.css";

const caps = Bebas_Neue({ subsets: ["latin"], weight: "400", variable: "--av-caps" });
const sans = Hanken_Grotesk({ subsets: ["latin"], weight: ["300", "400", "500"], variable: "--av-sans" });

export const metadata: Metadata = {
  title: "Avelar Cafés | Replica 28",
  description:
    "A fictional heritage coffee roaster in the UI and motion of Delta Cafés: a pill navigation round a centred mark, an autoplaying hero with card stack and timed tabs, a draggable row of coloured packs, a slowly orbiting collage of family photographs, line-art capsules for the coffee cycle, portrait strips that slide against the scroll, a quiz floating in a field of packs and a sustainability drawing that draws itself.",
};

export default function Page() {
  return (
    <div className={`${caps.variable} ${sans.variable}`}>
      <Site />
    </div>
  );
}
