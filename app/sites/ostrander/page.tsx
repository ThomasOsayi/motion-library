import type { Metadata } from "next";
import { Rubik } from "next/font/google";
import Site from "@/components/sites/ostrander/Site";
import "./ostrander.css";

// The reference sets everything in Rubik (free on Google Fonts): 400 body, 600 buttons, 700 headings.
const rubik = Rubik({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--os-font" });

export const metadata: Metadata = {
  title: "Ostrander Museum | Motion Library replica",
  description:
    "A fictional museum of fine arts in the layout and motion of the Frans Hals Museum site: a dismissible notice bar, a boxed logo header on a full-bleed hero with rounded bottom corners and a pause button, an intro panel overlapping a painting, snap card rails with arrow buttons and slow hover zooms, family activity cards with tags, big captioned banners on warm peach, ink and sage colour fields, and a full-screen menu that fades in.",
};

export default function Page() {
  return (
    <div className={rubik.variable}>
      <Site />
    </div>
  );
}
