import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import Site from "@/components/sites/neel/Site";
import "./neel.css";

const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["300", "400", "500"], style: ["normal", "italic"], variable: "--nl-serif" });
const sans = Manrope({ subsets: ["latin"], weight: ["300", "400", "600"], variable: "--nl-sans" });

export const metadata: Metadata = {
  title: "Neel, Indian dining | Motion Library replica",
  description:
    "A fictional Indian restaurant in the UI and motion of Qissa: blossom petals drifting over a night hero on canvas, a title that sharpens out of blur, plates that roll across the screen turning as you scroll, a gold band of words, a feast photo that opens on a pin, counters, a drifting room gallery and gold buttons with a passing shine.",
};

export default function Page() {
  return (
    <div className={`${serif.variable} ${sans.variable}`}>
      <Site />
    </div>
  );
}
