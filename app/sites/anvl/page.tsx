import type { Metadata } from "next";
import { Anton, Inter, JetBrains_Mono } from "next/font/google";
import Site from "@/components/sites/anvl/Site";
import "./anvl.css";

const cond = Anton({ subsets: ["latin"], weight: "400", variable: "--av-cond" });
const sans = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--av-sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: "400", variable: "--av-mono" });

export const metadata: Metadata = {
  title: "Anvl, sites for personal trainers | Motion Library replica",
  description:
    "A fictional template studio for personal trainers in the UI and motion of Ironflow: a WebGL ingot whose cracks glow hotter as you scroll to forge it, a pinned hero that hands off to the headline, sticky template cards that stack and sink, a 3D field guide, a glowing pricing tier and a giant heated wordmark.",
};

export default function Page() {
  return (
    <div className={`${cond.variable} ${sans.variable} ${mono.variable}`}>
      <Site />
    </div>
  );
}
