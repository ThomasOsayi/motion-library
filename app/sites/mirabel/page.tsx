import type { Metadata } from "next";
import { GFS_Neohellenic, Ysabeau_Infant, Inter } from "next/font/google";
import Site from "@/components/sites/mirabel/Site";
import "./mirabel.css";

const serif = GFS_Neohellenic({ subsets: ["latin"], weight: "400", variable: "--mb-serif" });
const alt = Ysabeau_Infant({ subsets: ["latin"], weight: ["500"], variable: "--mb-alt" });
const ui = Inter({ subsets: ["latin"], variable: "--mb-ui" });

export const metadata: Metadata = {
  title: "Mirabel | Replica 10",
  description:
    "A fictional oat milk bath and body line in the UI and motion of penelope-care.com: an orange hero that rises from the bottom, a pinned sentence of pills and little illustrations that zips in sideways, a drifting product rail with a working cart, a scroll-pinned fan deck that recolours the page per series, a sliding ingredients row and a mega menu.",
};

export default function Page() {
  return (
    <div className={`${serif.variable} ${alt.variable} ${ui.variable}`}>
      <Site />
    </div>
  );
}
