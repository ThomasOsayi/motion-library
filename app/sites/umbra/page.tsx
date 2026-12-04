import type { Metadata } from "next";
import { Inter_Tight, DM_Mono, Gloock } from "next/font/google";
import Site from "@/components/sites/umbra/Site";
import "./umbra.css";

const sans = Inter_Tight({ subsets: ["latin"], variable: "--um-sans" });
const mono = DM_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--um-mono" });
const serif = Gloock({ subsets: ["latin"], weight: "400", variable: "--um-serif" });

export const metadata: Metadata = {
  title: "Umbra | Replica 18",
  description:
    "A fictional independent streetwear boutique in the UI and motion of oflyn.fr: a black loader with a spinning emblem, a three.js gallery room playing a film on its walls, words that sharpen out of blur, story-style product cards with quick add, a hotspot photo, a hover-switched lookbook, a bag that shrinks the page into a card and a huge serif wordmark over a living navy gradient.",
};

export default function Page() {
  return (
    <div className={`${sans.variable} ${mono.variable} ${serif.variable}`}>
      <Site />
    </div>
  );
}
