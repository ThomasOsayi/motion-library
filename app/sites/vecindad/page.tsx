import type { Metadata } from "next";
import { Antonio, Newsreader, Roboto_Mono } from "next/font/google";
import Site from "@/components/sites/vecindad/Site";
import "./vecindad.css";

const cond = Antonio({ subsets: ["latin"], weight: ["400", "700"], variable: "--vc-cond" });
const serif = Newsreader({ subsets: ["latin"], weight: ["400"], variable: "--vc-serif" });
const mono = Roboto_Mono({ subsets: ["latin"], weight: ["400"], variable: "--vc-mono" });

export const metadata: Metadata = {
  title: "Vecindad, a neighbourhood in 3D | Motion Library replica",
  description:
    "A fictional housing estate in the UI and motion of Colonia Zacamil: a title with a photo set into the line that grows to fill the screen, then a camera flight into a three.js model of slab blocks with painted end walls, trees, people and cars on a ring road, with drag to look, scroll to zoom, a day and night switch, a before-and-after toggle for the murals and guided routes.",
};

export default function Page() {
  return (
    <div className={`${cond.variable} ${serif.variable} ${mono.variable}`}>
      <Site />
    </div>
  );
}
