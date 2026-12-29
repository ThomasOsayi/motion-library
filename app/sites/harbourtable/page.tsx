import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import Site from "@/components/sites/harbourtable/Site";
import "./harbourtable.css";

// The reference sets everything in TT Commons Pro (light display, semibold UI). Figtree 300 to 600 stands in.
const sans = Figtree({ subsets: ["latin"], weight: ["300", "400", "500", "600"], variable: "--ht-sans" });

export const metadata: Metadata = {
  title: "Harbour Table Fortnight | Motion Library replica",
  description:
    "A fictional port city's restaurant fortnight in the layout and motion of Thessaloniki sto Piato (thessalonikistopiato.gr): a terracotta header that shrinks on scroll, a pixel mosaic that rains onto the hero photo, big dates, pixel tiles drifting over the intro, a cuisine slider whose photos break into lilac pixels on hover, a split restaurant index that closes up as it scrolls, recipe cards whose colour boxes grow over the photo, chef portraits that pixelate into a silhouette, pill buttons with hopping letters and a pixel arrow, and a giant mosaic wordmark footer.",
};

export default function Page() {
  return (
    <div className={sans.variable}>
      <Site />
    </div>
  );
}
