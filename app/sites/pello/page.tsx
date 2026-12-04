import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import Site from "@/components/sites/pello/Site";
import "./pello.css";

const sans = Inter_Tight({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--pl-sans" });

export const metadata: Metadata = {
  title: "Pello, furniture from Lisbon | Replica 30",
  description:
    "A fictional furniture maker in the UI and motion of Noho: a split hero with three columns of coloured photo tiles drifting at different speeds, statements with tiny inline photo chips that pop in, two big product panels whose colour swatches tint the page, quiz and question tabs, a materials list, pinned horizontal stories and a square-tiled FAQ.",
};

export default function Page() {
  return (
    <div className={sans.variable}>
      <Site />
    </div>
  );
}
