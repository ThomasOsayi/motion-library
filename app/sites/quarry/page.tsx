import type { Metadata } from "next";
import { Inter_Tight, Cormorant } from "next/font/google";
import Site from "@/components/sites/quarry/Site";
import "./quarry.css";

const sans = Inter_Tight({ subsets: ["latin"], weight: ["400", "500"], variable: "--qy-sans" });
const serif = Cormorant({ subsets: ["latin"], weight: ["500"], variable: "--qy-serif" });

export const metadata: Metadata = {
  title: "Quarry, metal card | Motion Library replica",
  description:
    "A fictional members card in the UI and motion of Moto: a brushed-metal three.js card that lifts off a plinth, turns over and stands up while photos fly past in depth, a dotted globe drawn from Natural Earth that spins with scroll, columns of amounts running in opposite directions, a concierge photo that opens from an inset and a hover list with a photo preview.",
};

export default function Page() {
  return (
    <div className={`${sans.variable} ${serif.variable}`}>
      <Site />
    </div>
  );
}
