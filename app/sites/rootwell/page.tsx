import type { Metadata } from "next";
import { Hanken_Grotesk } from "next/font/google";
import Site from "@/components/sites/rootwell/Site";
import "./rootwell.css";

// The reference sets everything in Lay Grotesk 400 / 500; Hanken Grotesk stands in at the same weights.
const sans = Hanken_Grotesk({ subsets: ["latin"], weight: ["400", "500"], variable: "--rw-sans" });

export const metadata: Metadata = {
  title: "Rootwell Institute | Motion Library replica",
  description:
    "A fictional nutrition practitioner certification school in the layout and motion of the Institute of Health (instituteofhealth.com): a crossfading photo hero with counting stat bars and ping-pong dots, a centre-focus course carousel that loops, grows an overview card and rolls a unit counter, a tabbed certification slider whose lines blur in out of depth, a pinned sequence of statements and feelings over a red cell field, sample practitioner profiles, an FAQ and a red closing call.",
};

export default function Page() {
  return (
    <div className={sans.variable}>
      <Site />
    </div>
  );
}
