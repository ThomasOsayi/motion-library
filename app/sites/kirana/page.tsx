import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import Site from "@/components/sites/kirana/Site";
import "./kirana.css";

const serif = Fraunces({ subsets: ["latin"], weight: ["100", "300"], style: ["normal", "italic"], variable: "--kr-serif" });
const sans = Manrope({ subsets: ["latin"], weight: ["400", "600"], variable: "--kr-sans" });

export const metadata: Metadata = {
  title: "Kirana Spa | Motion Library replica",
  description:
    "Fictional spa and wellness retreat rebuilt 1:1 in the UI of Antara Spa & Wellness: a spaced thin serif wordmark over a candlelit hero, colour panels that rise as round arches and flatten as they reach the top, italic hairline serif statements, two treatment photos drifting sideways, a fronds overlay rising over the lounge photo, tilted promo cards on deep green and a circle-wipe menu from a vertical side pill.",
};

export default function Page() {
  const v = { ["--kr-serif" as string]: serif.style.fontFamily, ["--kr-sans" as string]: sans.style.fontFamily };
  return (
    <div className={`${serif.variable} ${sans.variable}`} style={v}>
      <Site />
    </div>
  );
}
