import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Site from "@/components/sites/harlow/Site";
import "./harlow.css";

const sans = Inter({ subsets: ["latin"], weight: ["700"], variable: "--hp-sans" });

export const metadata: Metadata = {
  title: "Harlow & Finch | Motion Library replica",
  description:
    "A fictional creative production company in the UI and motion of Bennett & Clive: a split wordmark that fills the loader and shrinks to the centre line, a client-name stack that hands each name from a right-hand queue to the top-left over full-bleed stills that wipe up, a services list that scales across from right to left, a breathing client wall and a footer the wordmark grows into.",
};

export default function Page() {
  return (
    <div className={sans.variable}>
      <Site />
    </div>
  );
}
