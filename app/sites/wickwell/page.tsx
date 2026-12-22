import type { Metadata } from "next";
import { EB_Garamond, Marcellus, Pinyon_Script } from "next/font/google";
import Site from "@/components/sites/wickwell/Site";
import "./wickwell.css";

// EB Garamond as on the reference; Herbik (caps and nav) stood in by Marcellus; 1871 Dreamer by Pinyon Script.
const serif = EB_Garamond({ subsets: ["latin"], weight: ["400", "700"], style: ["normal", "italic"], variable: "--ww-serif" });
const caps = Marcellus({ subsets: ["latin"], weight: ["400"], variable: "--ww-caps" });
const script = Pinyon_Script({ subsets: ["latin"], weight: ["400"], variable: "--ww-script" });

export const metadata: Metadata = {
  title: "Wickwell Lightworks | Motion Library replica",
  description:
    "A fictional artisan lighting workshop in the layout and motion of Huey Lightshop (hueylightshop.com): a paper-grain storybook shop with a World: Awake / Dreaming switch that turns the page mauve, draws vines in from the edges and sends a lantern bearer after the cursor, bestsellers in drawn chamfered frames, shop-the-look dots, a hover index with an ornate frame and a dinner party room whose objects can be dragged anywhere.",
};

export default function Page() {
  return (
    <div className={`${serif.variable} ${caps.variable} ${script.variable}`}>
      <Site />
    </div>
  );
}
