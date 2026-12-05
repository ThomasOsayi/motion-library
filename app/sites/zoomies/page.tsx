import type { Metadata } from "next";
import { Bayon, Inter_Tight } from "next/font/google";
import Site from "@/components/sites/zoomies/Site";
import "./zoomies.css";

const display = Bayon({ subsets: ["latin"], weight: "400", variable: "--zm-display" });
const sans = Inter_Tight({ subsets: ["latin"], weight: ["400", "500"], variable: "--zm-sans" });

export const metadata: Metadata = {
  title: "Zoomies Walk Club | Motion Library replica",
  description:
    "A fictional dog walking and pet sitting club in the UI and motion of Don't Board Me (Awwwards Site of the Year 2024, Users' Choice): a throw-the-ball gate whose hole opens from where the ball lands, a brush-stroke shaggy dog on cream, a toy ring that turns with a 5 second service slider, a pinned pile of how-it-works cards, sample stories with chasing cursor letters, blue price cards and a scatter of dog photos that follow the pointer.",
};

export default function Page() {
  return (
    <div className={`${display.variable} ${sans.variable}`}>
      <Site />
    </div>
  );
}
