import type { Metadata } from "next";
import { Cormorant_Garamond, Montserrat, Pinyon_Script } from "next/font/google";
import Site from "@/components/sites/chezlune/Site";
import "./chezlune.css";

const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["300", "400", "500"], style: ["normal", "italic"], variable: "--cl2-serif" });
const sans = Montserrat({ subsets: ["latin"], weight: ["200", "400", "500", "600", "700"], variable: "--cl2-sans" });
const scr = Pinyon_Script({ subsets: ["latin"], weight: ["400"], variable: "--cl2-scr" });

export const metadata: Metadata = {
  title: "Chez Lune, French bistro | Motion Library replica",
  description:
    "A fictional Parisian bistro rebuilt 1:1 in the layout of Blanchette Soho: three arched windows with drawn vine frames, quick links, a tabbed photo strip with arrows, alternating split sections with gentle parallax, event cards with date badges, drifting review rows, an illustrated booking block, a drawn map and a dark green footer.",
};

export default function Page() {
  return (
    <div className={`${serif.variable} ${sans.variable} ${scr.variable}`}>
      <Site />
    </div>
  );
}
