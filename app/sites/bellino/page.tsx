import type { Metadata } from "next";
import { Fraunces, Figtree } from "next/font/google";
import Site from "@/components/sites/bellino/Site";
import "./bellino.css";

const serif = Fraunces({ subsets: ["latin"], style: ["normal", "italic"], axes: ["SOFT", "WONK", "opsz"], variable: "--bl-serif" });
const sans = Figtree({ subsets: ["latin"], weight: ["400", "600", "700"], variable: "--bl-sans" });

export const metadata: Metadata = {
  title: "Bellino, pizzeria and bar | Replica 32",
  description:
    "A fictional family restaurant in the UI and motion of Pizza Délice: soft wonky serif headlines on tomato red, a hero photo inside a breathing blob, floating circle photos, a pinned carousel of daily specials where the whole room changes colour per plate, stacking stat circles, live music cards, a careers accordion and a slide-in booking form.",
};

export default function Page() {
  return (
    <div className={`${serif.variable} ${sans.variable}`}>
      <Site />
    </div>
  );
}
