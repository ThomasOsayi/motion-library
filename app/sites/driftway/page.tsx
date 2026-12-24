import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import Site from "@/components/sites/driftway/Site";
import "./driftway.css";

// The reference sets everything in F37 Bolton; Inter Tight stands in at the same sizes and tracking.
const sans = Inter_Tight({ subsets: ["latin"], weight: ["400", "700"], variable: "--dw-sans" });

export const metadata: Metadata = {
  title: "Driftway | Motion Library replica",
  description:
    "A fictional electric travel trailer launch in the layout and motion of Lightship (lightshiprv.com): a black loader that opens through a growing window, a header that clips into a centred frosted pill, a hero whose full-bleed photo clips into a middle slot while photos slide in from both sides, a title that splits to the edges, cards that stack and shrink through a giant sticky product name, feature and journal carousels, a closer-look band, a newsletter panel and a large footer.",
};

export default function Page() {
  return (
    <div className={sans.variable}>
      <Site />
    </div>
  );
}
