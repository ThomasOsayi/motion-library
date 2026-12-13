import type { Metadata } from "next";
import { Tenor_Sans, Inter } from "next/font/google";
import Site from "@/components/sites/lightwell/Site";
import "./lightwell.css";

// Optima on the reference -> Tenor Sans (a flared humanist sans in the same spirit). Graphik -> Inter.
const head = Tenor_Sans({ subsets: ["latin"], weight: "400", variable: "--lw-head" });
const ui = Inter({ subsets: ["latin"], weight: ["400", "500"], variable: "--lw-ui" });

export const metadata: Metadata = {
  title: "Lightwell | Motion Library replica",
  description:
    "A fictional architecture practice in the layout and motion of Powerhouse Company: an endless wall of project photos that flies in, zooms on the wheel and pans on drag around a fixed wordmark, a tile that grows into a full-bleed project page with a scroll-progress close ring, and a filterable project index.",
};

export default function Page() {
  return (
    <div className={`${head.variable} ${ui.variable}`}>
      <Site />
    </div>
  );
}
