import type { Metadata } from "next";
import { Rubik, DM_Sans, Kalam } from "next/font/google";
import Site from "@/components/sites/gravelwood/Site";
import "./gravelwood.css";

const heavy = Rubik({ subsets: ["latin"], weight: ["800", "900"], variable: "--gw-heavy" });
const sans = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--gw-sans" });
const hand = Kalam({ subsets: ["latin"], weight: ["700"], variable: "--gw-hand" });

export const metadata: Metadata = {
  title: "Gravelwood Weekend, gravel festival | Motion Library replica",
  description:
    "Fictional gravel race weekend rebuilt 1:1 in the UI and motion of Gravelle du Parc: a floating pill header, a rounded hero card, a tilted film card that grows into a framed player, a statement that brightens word by word, tossed stat cards, stacking event cards, a drifting rider carousel, an interactive course map with checkpoints and an elevation profile, scattered experience cards joined by a drawn dashed trail, a site map, a weekend schedule inside a giant circle, sponsor tiers, volunteers, press, a shop and an arched footer line.",
};

export default function Page() {
  return (
    <div
      className={`${heavy.variable} ${sans.variable} ${hand.variable}`}
      style={{ ["--gw-heavy" as string]: heavy.style.fontFamily, ["--gw-sans" as string]: sans.style.fontFamily, ["--gw-hand" as string]: hand.style.fontFamily }}
    >
      <Site />
    </div>
  );
}
