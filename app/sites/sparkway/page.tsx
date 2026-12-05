import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import Site from "@/components/sites/sparkway/Site";
import "./sparkway.css";

const sans = Figtree({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--sw-sans" });

export const metadata: Metadata = {
  title: "Sparkway Cleaning | Motion Library replica",
  description:
    "Fictional home cleaning membership rebuilt 1:1 in the UI of Homeaglow: a promo strip, a photo hero with a floating zip-code card, a sticky booking column with an offer timer and selectable hour packages, a reviews column, an hours chart, a line drawing that sketches itself, what's included, an accordion FAQ, a service-area check and a sticky mobile booking bar.",
};

export default function Page() {
  const v = { ["--sw-sans" as string]: sans.style.fontFamily };
  return (
    <div className={sans.variable} style={v}>
      <Site />
    </div>
  );
}
