import type { Metadata } from "next";
import { DM_Sans, Instrument_Serif } from "next/font/google";
import Site from "@/components/sites/daylit/Site";
import "./daylit.css";

const sans = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--dl-sans" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: ["400"], style: ["normal", "italic"], variable: "--dl-serif" });

export const metadata: Metadata = {
  title: "Daylit Vitamins | Motion Library replica",
  description:
    "Fictional supplement brand rebuilt 1:1 in the UI of Ritual: a navy and yellow DTC store with a photo that wipes open beside a headline with an italic serif word, a spinning offer badge, a product carousel of drawn capsule bottles that float and reveal add buttons on hover, an icon trust row, a photo that irises open, a traceability map with pulsing pins, category tiles, a community photo marquee and a delayed offer popup.",
};

export default function Page() {
  const v = { ["--dl-sans" as string]: sans.style.fontFamily, ["--dl-serif" as string]: serif.style.fontFamily };
  return (
    <div className={`${sans.variable} ${serif.variable}`} style={v}>
      <Site />
    </div>
  );
}
