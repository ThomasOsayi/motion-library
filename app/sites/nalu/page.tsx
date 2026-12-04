import type { Metadata } from "next";
import { Khand, Patrick_Hand, Inter } from "next/font/google";
import Site from "@/components/sites/nalu/Site";
import "./nalu.css";

const disp = Khand({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--nl-disp" });
const hand = Patrick_Hand({ subsets: ["latin"], weight: ["400"], variable: "--nl-hand" });
const body = Inter({ subsets: ["latin"], weight: ["400", "500"], variable: "--nl-body" });

export const metadata: Metadata = {
  title: "Nalu Coconut Co. | Motion Library replica",
  description:
    "Fictional coconut water brand rebuilt 1:1 in the UI and motion of Palmo: a drawn coconut that tilts with the cursor under a swaying palm, a pinned scene where the coconut cracks open, nutrition badges pop around its water, it closes and turns into a can with a running counter, a sliding can parade, a brown scalloped band with a rotating word, flavour cards with a basket toast, tilted photo prints, a box carousel and a palm-framed wordmark footer.",
};

export default function Page() {
  const v = { ["--nl-disp" as string]: disp.style.fontFamily, ["--nl-hand" as string]: hand.style.fontFamily, ["--nl-body" as string]: body.style.fontFamily };
  return (
    <div className={`${disp.variable} ${hand.variable} ${body.variable}`} style={v}>
      <Site />
    </div>
  );
}
