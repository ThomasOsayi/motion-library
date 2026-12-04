import type { Metadata } from "next";
import { Young_Serif, Averia_Serif_Libre, Rubik_Wet_Paint } from "next/font/google";
import Site from "@/components/sites/goblin/Site";
import "./goblin.css";

const serif = Young_Serif({ subsets: ["latin"], weight: "400", variable: "--gb-serif" });
const body = Averia_Serif_Libre({ subsets: ["latin"], weight: ["300", "400", "700"], style: ["normal", "italic"], variable: "--gb-body" });
const logo = Rubik_Wet_Paint({ subsets: ["latin"], weight: "400", variable: "--gb-logo" });

export const metadata: Metadata = {
  title: "Goblin Sours, sour candy | Motion Library replica",
  description:
    "A fictional sour candy shop in the UI and motion of SourBoys: a cave-wall backdrop, a wooden nav with a slime logo, a hero carousel of bags drawn in code with orbiting gummies, ribbon banners, trading-card products with starbursts and sour meters, parchment review notes, a fanned variety pack, sourness filters, bundles, a torn-paper notify block, FAQ and a cart toast.",
};

export default function Page() {
  return (
    <div className={`${serif.variable} ${body.variable} ${logo.variable}`}>
      <Site />
    </div>
  );
}
