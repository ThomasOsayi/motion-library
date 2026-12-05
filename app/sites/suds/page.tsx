import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import Site from "@/components/sites/suds/Site";
import "./suds.css";

const sans = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800", "900"], variable: "--sd-sans" });

export const metadata: Metadata = {
  title: "Suds Car Wash | Motion Library replica",
  description:
    "Fictional express car wash rebuilt 1:1 in the UI of Quick Quack: an inset photo hero with pill nav and a zip finder, membership plan cards with an unlimited or single wash toggle that slides and swaps prices, check and cross feature lists, benefit tiles with a drawn otter mascot, a merch banner with a colour wave and a green drifting review wall.",
};

export default function Page() {
  const v = { ["--sd-sans" as string]: sans.style.fontFamily };
  return (
    <div className={sans.variable} style={v}>
      <Site />
    </div>
  );
}
