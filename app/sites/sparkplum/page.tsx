import type { Metadata } from "next";
import { Ubuntu, Inter } from "next/font/google";
import Site from "@/components/sites/sparkplum/Site";
import "./sparkplum.css";

// The reference sets headings in Ubuntu (500 / 700) and UI and body copy in Inter (400 to 700); both are free
// Google fonts, so the same families are used here.
const ubuntu = Ubuntu({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--sp-ubuntu" });
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--sp-inter" });

export const metadata: Metadata = {
  title: "Sparkplum | Motion Library replica",
  description:
    "A fictional online car diagnosis and vetted garage network in the layout and motion of DriveBerry (driveberry.fr): a floating rounded header with two quick action tabs and a green Free tag, a percent loader, a pinned photo hero that insets and hands over to a pink phone journey with pop-up tooltips and a drifting marquee, a pain point marquee over a tick gauge, sticky tabbed how it works rows, a sample review card deck, a horizontal chat panel scroll, a network map that fills and drops pins, a growing article carousel, a CTA card with wandering light blobs and a ring counter, and a red footer with a parallax wordmark.",
};

export default function Page() {
  return (
    <div className={`${ubuntu.variable} ${inter.variable}`}>
      <Site />
    </div>
  );
}
