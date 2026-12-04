import type { Metadata } from "next";
import { Lexend_Exa, Antonio, Inter } from "next/font/google";
import Site from "@/components/sites/cardon/Site";
import "./cardon.css";

const wide = Lexend_Exa({ subsets: ["latin"], weight: ["300", "400", "500"], variable: "--cd-wide" });
const cond = Antonio({ subsets: ["latin"], weight: ["100", "200", "400"], variable: "--cd-cond" });
const body = Inter({ subsets: ["latin"], weight: ["400", "500"], variable: "--cd-body" });

export const metadata: Metadata = {
  title: "Cardón | Motion Library replica",
  description:
    "Fictional sea-and-desert restaurant rebuilt 1:1 in the UI and motion of Ballena Cabo: a floating translucent pill header that turns light over cream sections, a slow hero with wide tracked capitals, full-bleed photos drifting slower than the page, a terracotta menu panel wiping in beside a plate, a card slider, a black and white portrait opening from an inset, a sage contact card rising over the landscape and a thin condensed wordmark footer.",
};

export default function Page() {
  const v = { ["--cd-wide" as string]: wide.style.fontFamily, ["--cd-cond" as string]: cond.style.fontFamily, ["--cd-body" as string]: body.style.fontFamily };
  return (
    <div className={`${wide.variable} ${cond.variable} ${body.variable}`} style={v}>
      <Site />
    </div>
  );
}
