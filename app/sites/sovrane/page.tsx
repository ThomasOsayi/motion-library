import type { Metadata } from "next";
import { Marcellus, Hanken_Grotesk } from "next/font/google";
import Site from "@/components/sites/sovrane/Site";
import "./sovrane.css";

// The reference sets its caps headings and wordmark in Columbia Serial (a flared, wide display serif) and its body in
// Overused Grotesk Book. Marcellus stands in for Columbia (same flared Roman caps), Hanken Grotesk 400 for Overused.
const serif = Marcellus({ subsets: ["latin"], weight: "400", variable: "--sv-serif" });
const sans = Hanken_Grotesk({ subsets: ["latin"], weight: ["400", "500"], variable: "--sv-sans" });

export const metadata: Metadata = {
  title: "Sovrane Events | Motion Library replica",
  description:
    "A fictional event planner and producer in the layout and interactions of Monarque Événements (monarque-evenements.com): a crest and wordmark loader whose logo flies up into the header, an oxblood hero whose scattered photos swell and lean with the cursor, a sticky navy statement where a portrait grows over the words and a round learn more bubble follows the pointer, ray curtain modals, a services grid on rules, a draggable photo strip with a progress pill and lightbox, a venue block, a direction-aware logo marquee, an orange sun CTA and a giant footer wordmark.",
};

export default function Page() {
  return (
    <div className={`${serif.variable} ${sans.variable}`}>
      <Site />
    </div>
  );
}
