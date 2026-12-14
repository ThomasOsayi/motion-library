import type { Metadata } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import Site from "@/components/sites/cuspwell/Site";
import "./cuspwell.css";

// Bagoss (headings) -> Inter Tight 400; Inter (UI and body) -> Inter.
const heading = Inter_Tight({ subsets: ["latin"], weight: ["400", "500", "700", "800"], variable: "--cw-head" });
const body = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--cw-body" });

export const metadata: Metadata = {
  title: "Cuspwell | Motion Library replica",
  description:
    "A fictional AI-assisted dental lab in the layout and motion of Dandy (meetdandy.com): a dark photo hero with an email pill and lime CTA, a pinned statement whose words glint lime as they light up, a pinned sideways rail of tall dark product cards, floating crowns with tabs, counting sample stats, a technician carousel with a stretching dot pill, a scanner section where the cream page darkens and lightens again, practice cards, a lab tour rail, an FAQ and a dark CTA band.",
};

export default function Page() {
  return (
    <div className={`${heading.variable} ${body.variable}`}>
      <Site />
    </div>
  );
}
