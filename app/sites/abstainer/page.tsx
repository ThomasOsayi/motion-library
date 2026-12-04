import type { Metadata } from "next";
import { League_Gothic, Archivo, Marcellus } from "next/font/google";
import Site from "@/components/sites/abstainer/Site";
import "./abstainer.css";

const cond = League_Gothic({ subsets: ["latin"], variable: "--ab-cond" });
const sans = Archivo({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--ab-sans" });
const serif = Marcellus({ subsets: ["latin"], weight: ["400"], variable: "--ab-serif" });

export const metadata: Metadata = {
  title: "The Abstainer, four-floor venue | Motion Library replica",
  description:
    "A fictional multi-venue pub rebuilt 1:1 in the UI and motion of The Rechabite: a condensed title with doodles standing in for letters, a film window that opens as an arch, a crest, event poster cards, colour banners, and a pinned run of venues where the backdrop colour changes and each photo rises through its title inside its own shape.",
};

export default function Page() {
  return (
    <div className={`${cond.variable} ${sans.variable} ${serif.variable}`}>
      <Site />
    </div>
  );
}
