import type { Metadata } from "next";
import { Anton, Poppins } from "next/font/google";
import Site from "@/components/sites/apotheka/Site";
import "./apotheka.css";

const anton = Anton({ subsets: ["latin"], weight: "400", variable: "--ap-anton" });
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "600"], variable: "--ap-pop" });

export const metadata: Metadata = {
  title: "Apotheka | Replica 33",
  description:
    "A fictional pharmacy brokerage in the UI and motion of phamilypharma.com: a green loader that shrinks into the hero frame, condensed headlines that rise line by line under a pink highlighter, rigged line-art hands that draw themselves on, wiggle, count the steps and fist-bump on scroll, stacking cards, an endless listings slider, a live search form, a self-drawing map with advisor cards and a contact pop-in.",
};

export default function Page() {
  return (
    <div className={`${anton.variable} ${poppins.variable}`}>
      <Site />
    </div>
  );
}
