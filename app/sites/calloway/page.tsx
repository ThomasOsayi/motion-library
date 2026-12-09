import type { Metadata } from "next";
import { Cormorant_Garamond, Karla } from "next/font/google";
import Site from "@/components/sites/calloway/Site";
import "./calloway.css";

// closest free matches: IvyPresto Display Thin (display) -> Cormorant Garamond Light,
// Karla Light / Regular (body and labels) -> Karla
const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["300", "400"], variable: "--cb-serif-f" });
const sans = Karla({ subsets: ["latin"], weight: ["300", "400"], variable: "--cb-sans-f" });

export const metadata: Metadata = {
  title: "Calloway Ballet | Motion Library replica",
  description:
    "A fictional ballet and Pilates school in the layout and motion of Arrais Ballet: a full-bleed studio hero with a thin display serif that floats down, a round Join button that wipes in, a split philosophy panel, hairline-ruled program, purpose and notes grids with original continuous-line dancer drawings, a dark director section, a header that hides on scroll, a phone sheet menu with a spinning line figure, and a season poster popup.",
};

export default function Page() {
  return (
    <div className={`${serif.variable} ${sans.variable}`}>
      <Site />
    </div>
  );
}
