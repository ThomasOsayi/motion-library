import type { Metadata } from "next";
import { Hanken_Grotesk, Gloock } from "next/font/google";
import Site from "@/components/sites/linde/Site";
import "./linde.css";

const sans = Hanken_Grotesk({ subsets: ["latin"], weight: ["400"], variable: "--ld-sans" });
const serif = Gloock({ subsets: ["latin"], weight: ["400"], variable: "--ld-serif" });

export const metadata: Metadata = {
  title: "Linde Rooms, boutique apartments | Motion Library replica",
  description:
    "Fictional boutique apartments rebuilt 1:1 in the UI and motion of Casa Momo: a split serif wordmark over the hero, statements that brighten word by word, rounded photos that grow to full screen, a staggered apartment grid, a host story, a pinned line where an arched window draws itself while objects drift past, rising philosophy cards, a reviews marquee and a terracotta footer wordmark.",
};

export default function Page() {
  return (
    <div className={`${sans.variable} ${serif.variable}`}>
      <Site />
    </div>
  );
}
