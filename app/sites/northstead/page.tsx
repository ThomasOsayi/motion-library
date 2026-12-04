import type { Metadata } from "next";
import { Montserrat, Poppins } from "next/font/google";
import Site from "@/components/sites/northstead/Site";
import "./northstead.css";

const sans = Montserrat({ subsets: ["latin"], weight: ["300", "400", "500", "600"], variable: "--ns-sans" });
const body = Poppins({ subsets: ["latin"], weight: ["400", "500"], variable: "--ns-body" });

export const metadata: Metadata = {
  title: "Northstead Realty | Motion Library replica",
  description:
    "A fictional real estate agency in the UI and motion of InterNest Realty: an aerial hero with a pill search bar, an off-market split, a dotted world map with country pins, a compass and live local time, a saveable listing rail, a service photo with a floating valuation card, new-build cards, a pinned pair of doors that part onto a penthouse and a chat bubble.",
};

export default function Page() {
  return (
    <div className={`${sans.variable} ${body.variable}`}>
      <Site />
    </div>
  );
}
