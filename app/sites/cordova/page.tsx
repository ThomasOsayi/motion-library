import type { Metadata } from "next";
import { Instrument_Sans } from "next/font/google";
import Site from "@/components/sites/cordova/Site";
import "./cordova.css";

const sans = Instrument_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--cd-sans" });

export const metadata: Metadata = {
  title: "Cordova Benefits | Motion Library replica",
  description:
    "Fictional employee benefits consultancy rebuilt 1:1 in the UI of Groupe Solar: deep teal with coral blocks and slowly drifting blurred colour glows, an uppercase headline drawn between ruled lines, offset photos with growing colour blocks, a mission paragraph with inline dots, a client logo marquee, a service list that swaps a sticky photo, a six-step process whose hexagon icons draw themselves and a fixed vertical evaluation tab.",
};

export default function Page() {
  const v = { ["--cd-sans" as string]: sans.style.fontFamily };
  return (
    <div className={sans.variable} style={v}>
      <Site />
    </div>
  );
}
