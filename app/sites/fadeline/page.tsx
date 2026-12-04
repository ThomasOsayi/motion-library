import type { Metadata } from "next";
import { Anton, Manrope } from "next/font/google";
import Site from "@/components/sites/fadeline/Site";
import "./fadeline.css";

const disp = Anton({ subsets: ["latin"], weight: ["400"], variable: "--fl-disp" });
const sans = Manrope({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], variable: "--fl-sans" });

export const metadata: Metadata = {
  title: "Fadeline Barber Co. | Motion Library replica",
  description:
    "A fictional two-shop barbershop rebuilt 1:1 in the UI and motion of Premium Barber Shop: a badge intro, condensed gradient headline, a reels slider with progress, a pinned three-room walkthrough, priced service tabs, a photo wall screen the page zooms into, location cards, a barber carousel, review cards, FAQ and a card footer.",
};

export default function Page() {
  return (
    <div className={`${disp.variable} ${sans.variable}`}>
      <Site />
    </div>
  );
}
