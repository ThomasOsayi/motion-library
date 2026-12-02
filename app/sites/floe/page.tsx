import type { Metadata } from "next";
import { Unbounded } from "next/font/google";
import { GeistMono } from "geist/font/mono";
import Site from "@/components/sites/floe/Site";
import "./floe.css";

const display = Unbounded({ subsets: ["latin"], weight: ["800"], variable: "--fl-display" });

export const metadata: Metadata = {
  title: "Floe | Replica 03",
  description:
    "Fictional venture studio. Replica of igloo.inc's real-time 3D scroll film: wireframe intro, igloo on a snow field, descent past ice crystals, assembling rings, particle mascot. Original brand, procedural 3D, CC0 textures.",
};

export default function Page() {
  return (
    <div className={`${display.variable} ${GeistMono.variable}`}>
      <Site />
    </div>
  );
}
