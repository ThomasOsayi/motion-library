import type { Metadata } from "next";
import { Libre_Franklin, Fredoka, Bangers, Patrick_Hand } from "next/font/google";
import Site from "@/components/sites/moko/Site";
import "./moko.css";

const ui = Libre_Franklin({ subsets: ["latin"], variable: "--mk-ui" });
const logo = Fredoka({ subsets: ["latin"], variable: "--mk-logo" });
const fx = Bangers({ subsets: ["latin"], weight: "400", variable: "--mk-fx" });
const comic = Patrick_Hand({ subsets: ["latin"], weight: "400", variable: "--mk-comic" });

export const metadata: Metadata = {
  title: "Moko Mania | Replica 29",
  description:
    "A fictional interactive comic in the UI and motion of ponpon-mania.com: a frog-head window cut into the screen with parallax illustration layers, an album-cover chapter carousel with a music pill, and a WebGL comic reader with draggable boards, living panels, popping speech bubbles and click-to-zoom panels. All art is generated SVG.",
};

export default function Page() {
  return (
    <div className={`${ui.variable} ${logo.variable} ${fx.variable} ${comic.variable}`}>
      <Site />
    </div>
  );
}
