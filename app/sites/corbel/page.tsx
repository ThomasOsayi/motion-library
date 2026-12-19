import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import Site from "@/components/sites/corbel/Site";
import "./corbel.css";

// Google Sans (the reference's only face, not on Google Fonts) -> Figtree, the closest open geometric
// sans with the same round bowls and double-storey a.
const sans = Figtree({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--cb-sans" });

export const metadata: Metadata = {
  title: "Corbel Talent | Motion Library replica",
  description:
    "A fictional recruitment agency in the layout and motion of Sphere Digital Recruitment (spheredigitalrecruitment.com): a dark photo-mosaic hero that drifts against the pointer and swaps three tiles every 1.2s, a menu box that grows into the main menu, a contained case-study slider with a progress bar, a rotating orbit graphic, an accordion of services, a sample quote, counting stats and a gradient call to action over rounded section seams.",
};

export default function Page() {
  return (
    <div className={sans.variable}>
      <Site />
    </div>
  );
}
