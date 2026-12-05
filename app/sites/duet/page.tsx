import type { Metadata } from "next";
import { Inter_Tight, Source_Serif_4 } from "next/font/google";
import Site from "@/components/sites/duet/Site";
import "./duet.css";

const sans = Inter_Tight({ subsets: ["latin"], weight: ["500", "700"], variable: "--du-sans" });
const serif = Source_Serif_4({ subsets: ["latin"], weight: ["400"], variable: "--du-serif" });

export const metadata: Metadata = {
  title: "Duet Therapy | Motion Library replica",
  description:
    "Fictional psychotherapy practice rebuilt 1:1 in the UI of Twofold Therapy: a Swiss-grid site with breathing double-exposure duotone portraits, a full-width white wordmark over the hero, a quiet centred line that cycles through services with a blur-in, a big photo opening out of an inset, hanging-indent paragraphs and a numbered service list with a cursor-following photo peek.",
};

export default function Page() {
  const v = { ["--du-sans" as string]: sans.style.fontFamily, ["--du-serif" as string]: serif.style.fontFamily };
  return (
    <div className={`${sans.variable} ${serif.variable}`} style={v}>
      <Site />
    </div>
  );
}
