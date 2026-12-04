import type { Metadata } from "next";
import { Tenor_Sans, Jost, Cormorant_Garamond } from "next/font/google";
import Site from "@/components/sites/orrery/Site";
import "./orrery.css";

const display = Tenor_Sans({ subsets: ["latin"], weight: "400", variable: "--or-sans" });
const ui = Jost({ subsets: ["latin"], variable: "--or-ui" });
const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["300", "400", "500"], style: ["normal", "italic"], variable: "--or-serif" });

export const metadata: Metadata = {
  title: "Maison Orrery | Replica 26",
  description:
    "A fictional watchmaker's launch experience in the UI and motion of the Cartier Watches & Wonders 2025 site: a beige loader, generated three.js gallery rooms with a real-time watch in each, one-gesture chapter transitions through a veil, a dot cursor, generated sound, and a white Discover view with a turnable watch and editorial renders.",
};

export default function Page() {
  return (
    <div className={`${display.variable} ${ui.variable} ${serif.variable}`}>
      <Site />
    </div>
  );
}
