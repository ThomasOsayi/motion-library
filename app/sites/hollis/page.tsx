import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import Site from "@/components/sites/hollis/Site";
import "./hollis.css";

const sans = Inter_Tight({ subsets: ["latin"], weight: ["400", "500"], variable: "--ho-sans" });

export const metadata: Metadata = {
  title: "Hollis Homes | Motion Library replica",
  description:
    "Fictional custom home builder rebuilt 1:1 in the UI of Haven Constructions: a giant blue wordmark hero, a grey pill menu that unfolds into a dark panel, an inset film that opens to full bleed, a pinned gallery whose frame grows while photos swap and side words drift, staggered project cards with parallax, a partner list driving an image slider, client story cards and a blue footer with a white wordmark.",
};

export default function Page() {
  const v = { ["--ho-sans" as string]: sans.style.fontFamily };
  return (
    <div className={sans.variable} style={v}>
      <Site />
    </div>
  );
}
