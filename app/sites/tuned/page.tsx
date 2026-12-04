import type { Metadata } from "next";
import { Inter_Tight, Newsreader } from "next/font/google";
import Site from "@/components/sites/tuned/Site";
import "./tuned.css";

const sans = Inter_Tight({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--tn-sans" });
const serif = Newsreader({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--tn-serif" });

export const metadata: Metadata = {
  title: "Tuned, performance cold brew | Motion Library replica",
  description:
    "A fictional canned cold brew in the UI and motion of Dialed: a three.js can with a code-painted label that rises from behind a giant sticky headline, tumbles through a red room of falling beans and blown receipts, then spins through a pinned flavour room where the label, colour and name change, followed by a product rail of CSS cans, ingredients, sample voices, FAQ and subscribe.",
};

export default function Page() {
  return (
    <div className={`${sans.variable} ${serif.variable}`}>
      <Site />
    </div>
  );
}
