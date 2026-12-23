import type { Metadata } from "next";
import { Gilda_Display, Pinyon_Script, Archivo, Figtree, Inter } from "next/font/google";
import Site from "@/components/sites/fallowmere/Site";
import "./fallowmere.css";

// Royale Couture Serif / Script / Sans stood in by Gilda Display, Pinyon Script and Archivo (width axis);
// body Figtree and UI Inter as on the reference.
const serif = Gilda_Display({ subsets: ["latin"], weight: "400", variable: "--fm-serif-f" });
const script = Pinyon_Script({ subsets: ["latin"], weight: "400", variable: "--fm-script-f" });
const brand = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--fm-brand-f" });
const body = Figtree({ subsets: ["latin"], weight: ["400", "500"], variable: "--fm-body-f" });
const ui = Inter({ subsets: ["latin"], weight: ["400"], variable: "--fm-ui-f" });

export const metadata: Metadata = {
  title: "Fallowmere Country Club | Motion Library replica",
  description:
    "A fictional lakeside golf and country club in the layout and motion of Elm Ridge Country Club (elmridgecc.com): a sticky info bar with hours, sample weather and a welcome ticker, a framed hero with a giant serif wordmark, ruled green and cream card grids, caps-and-script headings that rise out of blur line by line, counting course stats, a tilted membership card that fans out, a heritage panel on striped green, a pin flag that grows and opens a newsletter dialog, a stripe page wipe and a footer wordmark set letter by letter.",
};

export default function Page() {
  return (
    <div className={`${serif.variable} ${script.variable} ${brand.variable} ${body.variable} ${ui.variable}`}>
      <Site />
    </div>
  );
}
