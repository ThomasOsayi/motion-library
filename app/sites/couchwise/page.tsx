import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import Site from "@/components/sites/couchwise/Site";
import "./couchwise.css";

const sans = Figtree({ subsets: ["latin"], weight: ["300", "400", "500", "700"], variable: "--cw-sans" });

export const metadata: Metadata = {
  title: "Couchwise | Motion Library replica",
  description:
    "Fictional therapist directory rebuilt 1:1 in the UI of Therapy in London: ruled notebook paper, a sticky envelope hero with a search field and a scalloped blue note that drops in, hand-drawn furniture doodles that draw themselves on scroll, green squiggle underlines, octagon article photos, folder-tab step cards, a marquee of rings and a scalloped blue footer with stacked tab panels.",
};

export default function Page() {
  const v = { ["--cw-sans" as string]: sans.style.fontFamily };
  return (
    <div className={sans.variable} style={v}>
      <Site />
    </div>
  );
}
