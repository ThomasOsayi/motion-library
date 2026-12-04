import type { Metadata } from "next";
import { Gloock, Unbounded, Hanken_Grotesk, Italianno } from "next/font/google";
import Site from "@/components/sites/vellara/Site";
import "./vellara.css";

const display = Gloock({ subsets: ["latin"], weight: "400", variable: "--va-dsp" });
const bold = Unbounded({ subsets: ["latin"], variable: "--va-bold" });
const body = Hanken_Grotesk({ subsets: ["latin"], variable: "--va-body" });
const script = Italianno({ subsets: ["latin"], weight: "400", variable: "--va-script" });

export const metadata: Metadata = {
  title: "Vellara | Replica 22",
  description:
    "A fictional Italian aperitivo house in the UI and motion of santionispirits.com: an age gate with split headlines, a dark brush-stroke hero that clouds over into a lettered comic story told in ink-treated photos, a scroll-poured 3D coupe and a generated three.js bottle carousel.",
};

export default function Page() {
  return (
    <div className={`${display.variable} ${bold.variable} ${body.variable} ${script.variable}`}>
      <Site />
    </div>
  );
}
