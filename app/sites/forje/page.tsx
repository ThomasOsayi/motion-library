import type { Metadata } from "next";
import { Inter, Dela_Gothic_One } from "next/font/google";
import Site from "@/components/sites/forje/Site";
import "./forje.css";

const sans = Inter({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--fj-sans" });
const disp = Dela_Gothic_One({ subsets: ["latin"], weight: ["400"], variable: "--fj-disp" });

export const metadata: Metadata = {
  title: "Forje | Motion Library replica",
  description:
    "Fictional AI manufacturing product rebuilt 1:1 in the UI of Nomu: a warm off-white SaaS page on a faint grid with orange highlights, a floating pill nav, drawn merch that pops between products in the hero, a violet case-study banner, an auto-advancing six-stage production tracker with filling steps, logo and product card marquees, feature rows with dotted factory maps and pins, an agent checkout mock and an orange footer card with a huge email field.",
};

export default function Page() {
  const v = { ["--fj-sans" as string]: sans.style.fontFamily, ["--fj-disp" as string]: disp.style.fontFamily };
  return (
    <div className={`${sans.variable} ${disp.variable}`} style={v}>
      <Site />
    </div>
  );
}
