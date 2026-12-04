import type { Metadata } from "next";
import { Bodoni_Moda, Inter } from "next/font/google";
import Site from "@/components/sites/wren/Site";
import "./wren.css";

const serif = Bodoni_Moda({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"], variable: "--wr-serif" });
const sans = Inter({ subsets: ["latin"], weight: ["400", "600"], variable: "--wr-sans" });

export const metadata: Metadata = {
  title: "Wren & Ink, tattoo studio | Replica 36",
  description:
    "A fictional tattoo studio in the UI and motion of Sonder Tattoo: a blush page with a spaced Bodoni wordmark over a frieze of botanical prints, a green story panel whose words fill in, values that tighten their letter spacing, stacking artist panels, a fanned deck of artist cards, style rows with a cursor photo preview, a card that flips on scroll, aftercare cards rising past a giant word and a canned-answer chat.",
};

export default function Page() {
  return (
    <div className={`${serif.variable} ${sans.variable}`}>
      <Site />
    </div>
  );
}
