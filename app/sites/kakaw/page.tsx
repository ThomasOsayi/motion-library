import type { Metadata } from "next";
import { Bowlby_One_SC, Figtree } from "next/font/google";
import Site from "@/components/sites/kakaw/Site";
import "./kakaw.css";

const disp = Bowlby_One_SC({ subsets: ["latin"], weight: ["400"], variable: "--kk-disp" });
const body = Figtree({ subsets: ["latin"], weight: ["400", "700"], variable: "--kk-body" });

export const metadata: Metadata = {
  title: "Kakaw Chocolat | Motion Library replica",
  description:
    "Fictional better-for-you chocolate shop rebuilt 1:1 in the UI and motion of Theobroma Chocolat: an inset hero with a spinning try-this burst and chocolate drips growing from every edge, a two-tone statement brightening word by word, a product section whose colour follows the tab, a pinned values card swapping photos and tags, drawn packs in best-seller cards, a story photo opening out of a blurred bean field and a giant wordmark footer.",
};

export default function Page() {
  const v = { ["--kk-disp" as string]: disp.style.fontFamily, ["--kk-body" as string]: body.style.fontFamily };
  return (
    <div className={`${disp.variable} ${body.variable}`} style={v}>
      <Site />
    </div>
  );
}
